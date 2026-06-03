import 'dotenv/config';
import { connectDB } from './config/db.js';
import { validateEnv } from './config/env.js';
import { getDbStatus } from './utils/dbStatus.js';
import app from './app.js';

const PORT = process.env.PORT || 5000;

const start = async () => {
  validateEnv();
  await connectDB();

  const dbStatus = getDbStatus();
  const dbIcon = dbStatus.connected ? '✓' : '⚠';
  const dbMessage = dbStatus.connected ? 'MongoDB connected' : 'MongoDB not connected';

  app.listen(PORT, () => {
    console.log(`${'✓'} Server running on port ${PORT}`);
    console.log(`${dbIcon} ${dbMessage}`);
  });
};

start();
