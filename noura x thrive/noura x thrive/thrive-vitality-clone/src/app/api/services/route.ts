import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';

// Sample services data for fallback
const sampleServices = [
  {
    _id: '1',
    name: 'IV Treatments',
    description: 'Revitalizing IV therapy to boost your energy and wellness',
    price: 150,
    duration: 60,
    category: 'IV Therapy',
    isActive: true
  },
  {
    _id: '2',
    name: 'Fat Freezing',
    description: 'Non-invasive fat reduction treatment',
    price: 300,
    duration: 90,
    category: 'Body Contouring',
    isActive: true
  },
  {
    _id: '3',
    name: 'Skin Tightening',
    description: 'Advanced skin tightening and rejuvenation',
    price: 200,
    duration: 45,
    category: 'Skin Care',
    isActive: true
  },
  {
    _id: '4',
    name: 'Physiotherapy',
    description: 'Professional physiotherapy and rehabilitation',
    price: 120,
    duration: 60,
    category: 'Therapy',
    isActive: true
  },
  {
    _id: '5',
    name: 'Chiropractic Care',
    description: 'Expert chiropractic adjustments and care',
    price: 100,
    duration: 45,
    category: 'Therapy',
    isActive: true
  },
  {
    _id: '6',
    name: 'Lymphatic Drainage',
    description: 'Therapeutic lymphatic drainage massage',
    price: 80,
    duration: 60,
    category: 'Massage',
    isActive: true
  },
  {
    _id: '7',
    name: 'Wood Therapy',
    description: 'Natural wood therapy for body contouring',
    price: 120,
    duration: 75,
    category: 'Body Contouring',
    isActive: true
  }
];

export async function GET() {
  try {
    console.log('Fetching services...');
    const { db } = await connectToDatabase();
    
    // Try to get services from database first
    try {
      const servicesCollection = db.collection('services');
      const dbServices = await servicesCollection
        .find({ isActive: true })
        .sort({ name: 1 })
        .project({ name: 1, description: 1, price: 1, duration: 1, category: 1 })
        .toArray();
      
      console.log(`Found ${dbServices.length} services in database`);
      
      // If no services in database, return sample data
      if (dbServices.length === 0) {
        console.log('No services found in database, using sample data');
        return NextResponse.json({
          success: true,
          services: sampleServices,
          message: 'Using sample services data'
        });
      }
      
      return NextResponse.json({
        success: true,
        services: dbServices
      });
    } catch (dbError) {
      console.warn('Database query failed, using sample data:', dbError);
      return NextResponse.json({
        success: true,
        services: sampleServices,
        message: 'Using sample services data due to database error'
      });
    }
  } catch (error) {
    console.error('Error fetching services:', error);
    return NextResponse.json({
      success: true,
      services: sampleServices,
      message: 'Using sample services data due to connection error'
    });
  }
}