import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';

export async function GET() {
  try {
    console.log('Testing database connection...');
    const { db, client } = await connectToDatabase();
    
    // Get database name
    const dbName = db.databaseName;
    console.log('Connected to database:', dbName);
    
    // Test basic database operations
    const collections = await db.listCollections().toArray();
    const collectionNames = collections.map(c => c.name);
    
    console.log('Available collections:', collectionNames);
    
    // Test if we can access the services collection
    const servicesCount = await db.collection('services').countDocuments();
    console.log('Services count:', servicesCount);
    
    // Get all databases (requires admin access)
    let allDatabases = [];
    try {
      const adminDb = client.db().admin();
      const dbList = await adminDb.listDatabases();
      allDatabases = dbList.databases.map(d => ({ name: d.name, sizeOnDisk: d.sizeOnDisk }));
    } catch (adminError) {
      console.log('Could not list all databases (requires admin privileges)');
    }
    
    return NextResponse.json({
      success: true,
      message: 'Database connection successful',
      databaseName: dbName,
      collections: collectionNames,
      servicesCount,
      allDatabases,
      connectionString: process.env.MONGODB_URI || 'mongodb://localhost:27017/noura'
    });
  } catch (error) {
    console.error('Database test failed:', error);
    return NextResponse.json({
      success: false,
      error: 'Database connection failed',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}