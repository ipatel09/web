const requiredVars = ['JWT_SECRET'];

const optionalVars = [
  'MONGODB_URI',
  'FRONTEND_URL',
  'ADMIN_USERNAME',
  'ADMIN_PASSWORD',
  'GMAIL_CLIENT_ID',
  'GMAIL_CLIENT_SECRET',
  'GMAIL_REFRESH_TOKEN',
  'GMAIL_SENDER_EMAIL',
];

export function validateEnv() {
  let hasMissingRequired = false;
  let hasMissingOptional = false;

  for (const key of requiredVars) {
    if (!process.env[key]) {
      console.error(`✖ Missing required environment variable: ${key}`);
      hasMissingRequired = true;
    }
  }

  for (const key of optionalVars) {
    if (!process.env[key]) {
      console.warn(`⚠️  Missing environment variable: ${key} (using defaults or skipping related features)`);
      hasMissingOptional = true;
    }
  }

  if (hasMissingRequired) {
    console.error('✖ Required environment variables are missing. Some features will not work.');
  }

  if (hasMissingRequired || hasMissingOptional) {
    console.warn('⚠️  Copy .env.example to .env and configure the values.');
  }
}
