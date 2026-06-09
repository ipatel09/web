import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import { validateEnv } from './config/env.js';
import { seedAdmin } from './utils/seed.js';
import { getDbStatus } from './utils/dbStatus.js';
import app from './app.js';

// config/jwt.js is loaded via the import chain: app → routes → controllers → services → jwt
// Its side-effect validation of JWT_SECRET runs automatically during app module evaluation.

const PORT = process.env.PORT || 5000;

const start = async () => {
  validateEnv();
  await connectDB();

  const dbStatus = getDbStatus();

  // Auto-seed admin account (idempotent — skips if already exists)
  if (dbStatus.connected) {
    await seedAdmin();
  } else {
    console.warn('⚠️  Skipping admin seed — database not connected.');
  }

  const dbIcon = dbStatus.connected ? '✓' : '⚠';
  const dbMessage = dbStatus.connected ? 'MongoDB connected' : 'MongoDB not connected';

  const server = app.listen(PORT, () => {
    console.log(`${'✓'} Server running on port ${PORT}`);
    console.log(`${dbIcon} ${dbMessage}`);
  });

  server.on('error', (error) => {
    if (error.code === 'EADDRINUSE') {
      console.error(`✖ Port ${PORT} is already in use. Stop the other server or set a different PORT in backend/.env.`);
      process.exit(1);
    }

    throw error;
  });

  // ─── Graceful Shutdown ───────────────────────────────────
  const shutdown = (signal) => {
    console.log(`\n${signal} received — shutting down gracefully...`);
    server.close(() => {
      console.log('✓ HTTP server closed');
      mongoose.connection.close(false).then(() => {
        console.log('✓ MongoDB connection closed');
        process.exit(0);
      });
    });

    // Force shutdown after 10 seconds
    setTimeout(() => {
      console.error('✖ Forced shutdown after timeout');
      process.exit(1);
    }, 10000).unref();
  };

  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
};

start();
