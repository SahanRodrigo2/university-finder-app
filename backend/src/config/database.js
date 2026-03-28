import mongoose from 'mongoose';
import config from './config.js';

export const connectDB = async () => {
  try {
    console.log('Connecting to MongoDB...');
    
    await mongoose.connect(config.mongodbUri, {
      dbName: config.mongodbDbName,
      retryWrites: true,
      w: 'majority',
    });

    console.log('✅ MongoDB connected successfully');
    return mongoose.connection;
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error.message);
    
    // If initial connection fails due to DNS or network, try local fallback
    if (error.message && error.message.includes('ENOTFOUND')) {
      const localUri = 'mongodb://localhost:27017/university-finder';
      console.warn(`Attempting fallback to local MongoDB at ${localUri}`);
      try {
        await mongoose.connect(localUri, {
          dbName: config.mongodbDbName || 'university-finder',
          retryWrites: true,
          w: 'majority',
        });
        console.log('✅ Fallback MongoDB connected successfully');
        return mongoose.connection;
      } catch (localErr) {
        console.error('❌ Local MongoDB connection failed:', localErr.message);
      }
    }

    process.exit(1);
  }
};

export const disconnectDB = async () => {
  try {
    await mongoose.disconnect();
    console.log('✅ MongoDB disconnected');
  } catch (error) {
    console.error('❌ MongoDB disconnection failed:', error.message);
  }
};

export default mongoose;
