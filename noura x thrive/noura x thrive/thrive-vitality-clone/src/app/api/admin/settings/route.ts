import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const client = new MongoClient(uri);
    await client.connect();
    const db = client.db('booking-app');

    let settings = await db.collection('settings').findOne({ type: 'system' });
    
    if (!settings) {
      settings = {
        type: 'system',
        siteName: 'Noura Wellness',
        siteDescription: 'Professional wellness and spa services',
        contactEmail: 'info@nourawellness.com',
        contactPhone: '+1 (555) 123-4567',
        timezone: 'America/New_York',
        currency: 'USD',
        bookingWindow: 90,
        cancellationWindow: 24,
        emailNotifications: true,
        smsNotifications: true,
        requireConfirmation: true,
        allowGuestBooking: false,
        workingHours: {
          monday: { open: '09:00', close: '18:00', enabled: true },
          tuesday: { open: '09:00', close: '18:00', enabled: true },
          wednesday: { open: '09:00', close: '18:00', enabled: true },
          thursday: { open: '09:00', close: '18:00', enabled: true },
          friday: { open: '09:00', close: '18:00', enabled: true },
          saturday: { open: '10:00', close: '16:00', enabled: true },
          sunday: { open: '10:00', close: '14:00', enabled: false }
        },
        createdAt: new Date(),
        updatedAt: new Date()
      };
      
      await db.collection('settings').insertOne(settings);
    }

    await client.close();

    const { _id, type, createdAt, updatedAt, ...settingsData } = settings;
    
    return NextResponse.json({ settings: settingsData });
  } catch (error) {
    console.error('Error fetching settings:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { settings } = body;

    if (!settings) {
      return NextResponse.json({ error: 'Settings are required' }, { status: 400 });
    }

    const client = new MongoClient(uri);
    await client.connect();
    const db = client.db('booking-app');

    const updateData = {
      ...settings,
      updatedAt: new Date()
    };

    await db.collection('settings').updateOne(
      { type: 'system' },
      { $set: updateData },
      { upsert: true }
    );

    await client.close();

    return NextResponse.json({ message: 'Settings updated successfully' });
  } catch (error) {
    console.error('Error updating settings:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}