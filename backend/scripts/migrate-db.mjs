// Migrate all data from 'test' database to 'meet' database
// Run: node backend/scripts/migrate-db.mjs

const MONGO_URI =
  'mongodb+srv://meet:meet123@export.2s8ton.mongodb.net';

import mongoose from 'mongoose';

async function main() {
  // Connect to 'test' database (source)
  const sourceConn = await mongoose.createConnection(`${MONGO_URI}/test?retryWrites=true&w=majority`).asPromise();
  console.log('✓ Connected to source: test');

  // Connect to 'meet' database (target)
  const targetConn = await mongoose.createConnection(`${MONGO_URI}/meet?retryWrites=true&w=majority`).asPromise();
  console.log('✓ Connected to target: meet');

  // Get all collections from source
  const collections = await sourceConn.db.listCollections().toArray();
  const collectionNames = collections.map((c) => c.name);

  console.log(`\n📋 Collections to migrate: ${collectionNames.join(', ')}`);
  console.log('');

  let totalMigrated = 0;

  for (const name of collectionNames) {
    // Read all documents from source collection
    const sourceDocs = await sourceConn.db.collection(name).find({}).toArray();
    console.log(`  ${name}: ${sourceDocs.length} documents found`);

    if (sourceDocs.length === 0) continue;

    // Clear target collection first to avoid duplicate key errors
    await targetConn.db.collection(name).deleteMany({});

    // Insert into target collection
    const result = await targetConn.db.collection(name).insertMany(sourceDocs);
    console.log(`  → ${result.insertedCount} documents migrated`);
    totalMigrated += result.insertedCount;
  }

  console.log(`\n═══════════════════════════════════════`);
  console.log(`✅ Migration complete: ${totalMigrated} total documents migrated`);
  console.log(`   Source: test → Target: meet`);
  console.log('');

  // Verify
  console.log('📊 Verification:');
  for (const name of collectionNames) {
    const srcCount = await sourceConn.db.collection(name).countDocuments();
    const tgtCount = await targetConn.db.collection(name).countDocuments();
    const status = srcCount === tgtCount ? '✓' : '✖';
    console.log(`  ${status} ${name}: source=${srcCount} target=${tgtCount}`);
  }

  await sourceConn.close();
  await targetConn.close();
  console.log('\n✓ Connections closed');
}

main().catch((err) => {
  console.error('Migration error:', err.message);
  process.exit(1);
});
