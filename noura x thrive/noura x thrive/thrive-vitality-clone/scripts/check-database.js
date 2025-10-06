const { MongoClient } = require('mongodb');

async function checkDatabase() {
  try {
    const client = await MongoClient.connect('mongodb://localhost:27017');
    const db = client.db('noura');
    
    console.log('=== DATABASE STATUS ===');
    
    const collections = ['services', 'staff', 'users', 'bookings', 'reviews', 'settings', 'serviceCategories'];
    
    for (const collectionName of collections) {
      try {
        const collection = db.collection(collectionName);
        const count = await collection.countDocuments();
        console.log(`${collectionName}: ${count} documents`);
        
        if (count > 0) {
          const sample = await collection.findOne();
          console.log(`  Sample: ${JSON.stringify(sample, null, 2).substring(0, 200)}...`);
        }
      } catch (err) {
        console.log(`${collectionName}: Error - ${err.message}`);
      }
    }
    
    await client.close();
  } catch (error) {
    console.error('Database connection failed:', error.message);
  }
}

checkDatabase();