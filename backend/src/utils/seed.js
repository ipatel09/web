import 'dotenv/config';
import { connectDB } from '../config/db.js';

async function seed() {
  await connectDB();
  console.log('Seeding...');
  // TODO: create admin user, sample products, default SiteSetting
  console.log('Seed complete');
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seed error:', err);
  process.exit(1);
});
