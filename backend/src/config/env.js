const requiredVars = ['MONGODB_URI', 'JWT_SECRET', 'FRONTEND_URL'];

export function validateEnv() {
  for (const key of requiredVars) {
    if (!process.env[key]) {
      console.error(`Missing required environment variable: ${key}`);
      process.exit(1);
    }
  }
}
