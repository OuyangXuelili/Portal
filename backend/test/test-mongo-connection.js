// Test MongoDB connection
require('dotenv').config();
const mongoose = require('mongoose');

async function testConnection() {
  try {
    console.log('🔄 Testing MongoDB Atlas connection...');
    console.log('MongoDB URI:', process.env.MONGO_URI ? 'Found' : 'Missing');
    
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Successfully connected to MongoDB Atlas');
    
    // Test basic operations
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log(`📊 Found ${collections.length} collections:`, 
                collections.map(c => c.name));
    
    await mongoose.disconnect();
    console.log('✅ Connection test completed');
    
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error.message);
    
    if (error.message.includes('authentication')) {
      console.log('💡 Authentication error - check username/password');
    } else if (error.message.includes('network')) {
      console.log('💡 Network error - check internet connection');
    } else if (error.message.includes('timeout')) {
      console.log('💡 Timeout error - check firewall/network');
    }
  }
}

testConnection();
