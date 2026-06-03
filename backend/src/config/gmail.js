import { google } from 'googleapis';
import logger from '../utils/logger.js';

const hasGmailCredentials =
  process.env.GMAIL_CLIENT_ID &&
  process.env.GMAIL_CLIENT_SECRET &&
  process.env.GMAIL_REFRESH_TOKEN;

if (!hasGmailCredentials) {
  logger.warn('⚠️  Gmail API credentials incomplete (requires GMAIL_CLIENT_ID, GMAIL_CLIENT_SECRET, GMAIL_REFRESH_TOKEN)');
  logger.warn('  Email notifications will be skipped until Gmail is configured.');
  logger.warn('  See .env.example for the required environment variables.');
}

let gmail = null;
let gmailInitialized = false;

if (hasGmailCredentials) {
  try {
    const oauth2Client = new google.auth.OAuth2(
      process.env.GMAIL_CLIENT_ID,
      process.env.GMAIL_CLIENT_SECRET,
      'https://developers.google.com/oauthplayground'
    );

    oauth2Client.setCredentials({
      refresh_token: process.env.GMAIL_REFRESH_TOKEN,
    });

    gmail = google.gmail({ version: 'v1', auth: oauth2Client });
    gmailInitialized = true;
  } catch (err) {
    logger.error(`✖ Failed to initialize Gmail client: ${err.message}`);
    gmail = null;
  }
}

export { gmail, gmailInitialized };
