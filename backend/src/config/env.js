const optionalVars = ['MONGODB_URI', 'JWT_SECRET', 'FRONTEND_URL', 'ADMIN_USERNAME', 'ADMIN_PASSWORD', 'GMAIL_CLIENT_ID', 'GMAIL_CLIENT_SECRET', 'GMAIL_REFRESH_TOKEN', 'GMAIL_SENDER_EMAIL'];

export function validateEnv() {
  let hasErrors = false;
  for (const key of optionalVars) {
    if (!process.env[key]) {
      console.warn(`⚠️  Missing environment variable: ${key} (using defaults or skipping related features)`);
      hasErrors = true;
    }
  }
  if (hasErrors) {
    console.warn('⚠️  Some features may be unavailable until environment variables are configured.');
    console.warn('   Copy .env.example to .env and fill in the values.');
  }
}
