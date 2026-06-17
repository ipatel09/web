import { gmail, gmailInitialized } from '../config/gmail.js';
import logger from '../utils/logger.js';

/**
 * Build a plain-text email body from an inquiry document.
 */
function buildEmailBody(inquiry) {
  return [
    'A new inquiry has been submitted on your website.',
    '',
    '── Contact Information ──',
    `Contact Name: ${inquiry.contactName}`,
    `Company:      ${inquiry.companyName || '—'}`,
    `Country:      ${inquiry.country || '—'}`,
    `Email:        ${inquiry.email}`,
    `Phone:        ${inquiry.phone || '—'}`,
    '',
    '── Request Details ──',
    `Request Type: ${inquiry.requestType || 'quote'}`,
    `Product:      ${inquiry.product || '—'}`,
    `Quantity:     ${inquiry.quantity != null ? inquiry.quantity : '—'}`,
    '',
    '── Message ──',
    inquiry.message || 'No message provided.',
    '',
    `Inquiry ID: ${inquiry._id}`,
    `Submitted:  ${new Date(inquiry.createdAt).toLocaleString()}`,
  ].join('\n');
}

/**
 * Encode a string to base64url format required by the Gmail API.
 */
function base64UrlEncode(str) {
  return Buffer.from(str)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

/**
 * Send an admin notification email when a new inquiry is submitted.
 *
 * The email is sent via the Gmail API using the configured service account.
 * Errors are logged but never thrown — the caller must not fail the
 * inquiry creation flow because of an email failure.
 */
export const sendInquiryNotification = async (inquiry) => {
  const senderEmail = process.env.GMAIL_SENDER_EMAIL;

  if (!senderEmail) {
    logger.warn('⚠️  GMAIL_SENDER_EMAIL not configured — skipping inquiry email notification');
    return;
  }

  if (!gmailInitialized) {
    logger.warn('⚠️  Gmail client not initialized — skipping inquiry email notification');
    return;
  }

  const subject = 'New Export Inquiry Received';
  const body = buildEmailBody(inquiry);

  // Construct the raw RFC 2822 message
  const rawMessage = [
    `From: ${senderEmail}`,
    `To: ${senderEmail}`,
    `Subject: ${subject}`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset="UTF-8"',
    '',
    body,
  ].join('\r\n');

  try {
    await gmail.users.messages.send({
      userId: 'me',
      requestBody: {
        raw: base64UrlEncode(rawMessage),
      },
    });

    logger.info(`✓ Inquiry email sent for inquiry ${inquiry._id}`);
  } catch (err) {
    logger.error(`⚠️  Inquiry email failed for inquiry ${inquiry._id}: ${err.message}`);
  }
};
