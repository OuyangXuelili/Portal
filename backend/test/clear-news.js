// Clear news collection and test
require('dotenv').config();
const mongoose = require('mongoose');
const News = require('../models/News');

async function clearAndTest() {
  try {
    console.log('🔄 Connecting to MongoDB Atlas...');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB Atlas');
    
    // Clear existing news
    const deleteResult = await News.deleteMany({});
    console.log(`🗑️ Cleared ${deleteResult.deletedCount} existing news`);
    
    // Check indexes
    console.log('📊 Checking indexes...');
    const indexes = await News.collection.listIndexes().toArray();
    console.log('Current indexes:', indexes.map(idx => idx.name));
    
    // Drop problematic index if exists
    try {
      await News.collection.dropIndex('slug_1');
      console.log('🗑️ Dropped slug_1 index');
    } catch (error) {
      console.log('💡 No slug_1 index to drop');
    }
    
    await mongoose.disconnect();
    console.log('✅ Cleanup completed');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

clearAndTest();
