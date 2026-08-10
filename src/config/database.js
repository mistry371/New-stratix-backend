import mongoose from 'mongoose';
import config from './index.js';

const connectDB = async () => {
  try {
    const redactedURI = config.mongo.uri.replace(/:([^:@]+)@/, ':***@');
    console.log("Starting DB Connection process...");
    console.log(`Connecting to MongoDB URI: ${redactedURI}`);
    const conn = await mongoose.connect(config.mongo.uri, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });
    console.log(`✅ MongoDB connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`❌ MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
};

mongoose.connection.on('disconnected', () => {
  console.warn('⚠️  MongoDB disconnected');
});

mongoose.connection.on('error', (err) => {
  console.error(`❌ MongoDB error: ${err.message}`);
});

export default connectDB;
