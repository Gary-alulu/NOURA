const { MongoClient } = require('mongodb');

// Connection URI - using the same default as the application
const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/noura';

// Sample data to initialize the database
const sampleData = {
  services: [
    {
      name: 'IV Treatments',
      description: 'Revitalizing IV therapy to boost your energy and wellness',
      price: 150,
      duration: 60,
      category: 'IV Therapy',
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      name: 'Fat Freezing',
      description: 'Non-invasive fat reduction treatment',
      price: 300,
      duration: 90,
      category: 'Body Contouring',
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      name: 'Skin Tightening',
      description: 'Advanced skin tightening and rejuvenation',
      price: 200,
      duration: 45,
      category: 'Skin Care',
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ],
  users: [
    {
      name: 'Admin User',
      email: 'admin@example.com',
      role: 'admin',
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ]
};

async function initDatabase() {
  const client = new MongoClient(uri);
  
  try {
    console.log('Connecting to MongoDB...');
    await client.connect();
    console.log('Connected successfully!');

    // Get the database name from URI or use 'noura'
    const dbName = uri.split('/').pop() || 'noura';
    const db = client.db(dbName);
    
    console.log(`Using database: ${dbName}`);

    // Check if collections already exist
    const collections = await db.listCollections().toArray();
    const collectionNames = collections.map(col => col.name);
    
    console.log('Existing collections:', collectionNames);

    // Initialize services collection
    if (!collectionNames.includes('services')) {
      console.log('Creating services collection...');
      await db.createCollection('services');
      
      console.log('Inserting sample services...');
      const servicesResult = await db.collection('services').insertMany(sampleData.services);
      console.log(`Inserted ${servicesResult.insertedCount} services`);
    } else {
      console.log('Services collection already exists, checking if empty...');
      const serviceCount = await db.collection('services').countDocuments();
      if (serviceCount === 0) {
        console.log('Services collection is empty, inserting sample data...');
        await db.collection('services').insertMany(sampleData.services);
        console.log('Sample services inserted');
      } else {
        console.log(`Services collection already has ${serviceCount} documents`);
      }
    }

    // Initialize users collection
    if (!collectionNames.includes('users')) {
      console.log('Creating users collection...');
      await db.createCollection('users');
      
      console.log('Inserting sample users...');
      const usersResult = await db.collection('users').insertMany(sampleData.users);
      console.log(`Inserted ${usersResult.insertedCount} users`);
    } else {
      console.log('Users collection already exists');
    }

    // Create indexes for better performance
    console.log('Creating indexes...');
    await db.collection('services').createIndex({ name: 1 });
    await db.collection('services').createIndex({ category: 1 });
    await db.collection('services').createIndex({ isActive: 1 });
    await db.collection('users').createIndex({ email: 1 }, { unique: true });
    
    console.log('Database initialization completed successfully!');
    
    // Show final collections
    const finalCollections = await db.listCollections().toArray();
    console.log('Final collections:', finalCollections.map(col => col.name));

  } catch (error) {
    console.error('Error initializing database:', error);
  } finally {
    await client.close();
    console.log('Database connection closed.');
  }
}

// Run the initialization
initDatabase();