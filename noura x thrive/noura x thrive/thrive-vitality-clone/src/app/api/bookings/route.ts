import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import Booking from '@/lib/models/Booking';
import Service from '@/lib/models/Service';
import nodemailer from 'nodemailer';

// Email configuration
const transporter = nodemailer.createTransporter({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

// SMS configuration using Twilio
const sendSMS = async (phone: string, message: string) => {
  try {
    const accountSid = process.env.TWILIO_ACCOUNT_SID;
    const authToken = process.env.TWILIO_AUTH_TOKEN;
    const fromNumber = process.env.TWILIO_PHONE_NUMBER;

    if (!accountSid || !authToken || !fromNumber) {
      console.log('Twilio credentials not configured, skipping SMS');
      return;
    }

    const client = require('twilio')(accountSid, authToken);

    await client.messages.create({
      body: message,
      from: fromNumber,
      to: phone
    });

    console.log('SMS notification sent successfully to:', phone);
  } catch (error) {
    console.error('Error sending SMS notification:', error);
    // Don't throw error to prevent booking failure due to SMS issues
  }
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, service, date, time, notes } = body;

    // Validate required fields
    if (!name || !email || !phone || !service || !date || !time) {
      return NextResponse.json(
        { message: 'All required fields must be filled' },
        { status: 400 }
      );
    }

    // Connect to database
    await connectToDatabase();

    // Get service details
    const serviceDoc = await Service.findById(service);
    const serviceName = serviceDoc ? serviceDoc.name : service;

    // Create new booking
    const booking = new Booking({
      name,
      email,
      phone,
      service: serviceName,
      serviceId: service,
      date,
      time,
      notes: notes || '',
      status: 'confirmed',
      price: serviceDoc ? serviceDoc.price : 0
    });

    const savedBooking = await booking.save();

    // Send confirmation email to user
    const userMailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Booking Confirmation - Thrive Vitality',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background-color: #f5f1eb; padding: 20px; text-align: center;">
            <h1 style="color: #8B4513; margin: 0;">Thrive Vitality</h1>
          </div>
          <div style="padding: 30px; background-color: #ffffff;">
            <h2 style="color: #8B4513;">Booking Confirmation</h2>
            <p>Dear ${name},</p>
            <p>Thank you for booking with Thrive Vitality! We have received your appointment request and will confirm it shortly.</p>
            <p>Here are your booking details:</p>
            <ul>
              <li><strong>Service:</strong> ${service}</li>
              <li><strong>Date:</strong> ${new Date(date).toLocaleDateString()}</li>
              <li><strong>Time:</strong> ${time}</li>
              ${notes ? `<li><strong>Notes:</strong> ${notes}</li>` : ''}
            </ul>
            <p>We look forward to seeing you!</p>
            <p>Best regards,</p>
            <p>The Thrive Vitality Team</p>
          </div>
          <div style="background-color: #f5f1eb; padding: 15px; text-align: center; font-size: 12px; color: #666;">
            <p>&copy; ${new Date().getFullYear()} Thrive Vitality. All rights reserved.</p>
          </div>
        </div>
      `
    };

    // Send notification email to admin
    const adminMailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.ADMIN_EMAIL || 'admin@thrivevitality.com',
      subject: `New Booking Request - ${service}`,
      html: `
        <div style="font-family: Arial, sans-serif;">
          <h2 style="color: #8B4513;">New Booking Request</h2>
          <div style="background-color: #f9f9f9; padding: 15px; border-radius: 5px;">
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone:</strong> ${phone}</p>
            <p><strong>Service:</strong> ${service}</p>
            <p><strong>Date:</strong> ${new Date(date).toLocaleDateString()}</p>
            <p><strong>Time:</strong> ${time}</p>
            ${notes ? `<p><strong>Notes:</strong> ${notes}</p>` : ''}
          </div>
          <p>Please log in to the admin dashboard to confirm this booking.</p>
        </div>
      `
    };

    // Send emails
    try {
      await transporter.sendMail(userMailOptions);
      await transporter.sendMail(adminMailOptions);
    } catch (emailError) {
      console.error('Email sending failed:', emailError);
      // Continue even if email fails - booking is still saved
    }

    // Send SMS notifications
    try {
      // SMS to admin
      await sendSMS(process.env.ADMIN_PHONE || '', `New booking: ${name} - ${serviceName} on ${date} at ${time}`);

      // SMS to user (optional - uncomment if you want to send SMS to users)
      // await sendSMS(phone, `Hi ${name}, your booking for ${serviceName} on ${date} at ${time} has been received. We'll confirm shortly!`);
    } catch (smsError) {
      console.error('SMS sending failed:', smsError);
      // Continue even if SMS fails - booking is still saved
    }

    return NextResponse.json({
      message: 'Booking submitted successfully',
      booking: savedBooking,
      notifications: {
        email: 'sent',
        sms: 'sent'
      }
    }, { status: 201 });

  } catch (error) {
    console.error('Booking creation error:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}