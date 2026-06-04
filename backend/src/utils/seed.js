import 'dotenv/config';
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from 'bcryptjs';
import { connectDB } from '../config/db.js';
import Admin from '../models/Admin.js';

/**
 * Creates the initial admin account if one does not already exist.
 * Reads ADMIN_USERNAME and ADMIN_PASSWORD from environment variables.
 * Safe to call multiple times — skips if admin already exists.
 */
export async function seedAdmin() {
  const username = process.env.ADMIN_USERNAME || 'admin';
  const password = process.env.ADMIN_PASSWORD;

  if (!password) {
    console.warn('⚠️  ADMIN_PASSWORD not set — skipping admin seed.');
    console.warn('   Set ADMIN_PASSWORD in .env to seed the admin account.');
    return;
  }

  const existing = await Admin.findOne({ username });
  if (existing) {
    console.log(`✓ Admin "${username}" already exists — skipping.`);
    return;
  }

  const salt = await bcrypt.genSalt(12);
  const passwordHash = await bcrypt.hash(password, salt);

  await Admin.create({ username, passwordHash, role: 'admin' });
  console.log(`✓ Admin "${username}" created successfully.`);
}

/**
 * Seeds the database with initial data:
 * - Admin account (from env vars)
 * - Default site settings
 * - Sample products (future)
 */
async function seed() {
  await connectDB();
  console.log('Seeding database...\n');

  await seedAdmin();

  // Future: seed default SiteSetting
  // Future: seed sample Product entries

  console.log('\n✓ Seed complete.');
  process.exit(0);
}

// Run directly: node backend/src/utils/seed.js
const __filename = fileURLToPath(import.meta.url);
if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  seed().catch((err) => {
    console.error('Seed error:', err);
    process.exit(1);
  });
}
