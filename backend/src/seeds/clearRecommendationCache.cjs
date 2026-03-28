require('dotenv').config();
const mongoose = require('mongoose');

const MONGODB_URI = process.env.MONGODB_URI;
const DB_NAME = process.env.DB_NAME || 'university-finder';

async function clearCache() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI, { dbName: DB_NAME });
    console.log('✅ Connected');

    const result = await mongoose.connection.db
      .collection('studentrecommendations')
      .deleteMany({});
    
    console.log(`✅ Cleared ${result.deletedCount} cached recommendations with NaN values`);

    const certResult = await mongoose.connection.db
      .collection('studentcertificationrecommendations')
      .deleteMany({});
    
    console.log(`✅ Cleared ${certResult.deletedCount} cached certification recommendations`);

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

clearCache();
