import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { ObjectId } from 'mongodb';
import nodemailer from 'nodemailer';
import twilio from 'twilio';

// Initialize email transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Initialize Twilio client
const twilioClient = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { db } = await connectToDatabase();
    const bookingId = params.id;

    // Find the booking
    const booking = await db.collection('bookings').findOne({ _id: new ObjectId(bookingId) });
    
    if (!booking) {
      return NextResponse.json({
        success: false,
        message: 'Booking not found'
      }, { status: 404 });
    }

    // Check if reminder was already sent
    if (booking.reminderSent) {
      return NextResponse.json({
        success: false,
        message: 'Reminder already sent for this booking'
      }, { status: 400 });
    }

    const bookingDate = new Date(booking.date);
    const today = new Date();
    const timeDiff = bookingDate.getTime() - today.getTime();
    const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));

    // Only send reminder if booking is within 7 days
    if (daysDiff > 7) {
      return NextResponse.json({
        success: false,
        message: 'Booking is too far in the future for a reminder'
      }, { status: 400 });
    }

    // Get admin settings for notification preferences
    const adminSettings = await db.collection('settings').findOne({ type: 'admin' });
    const notifyEmail = adminSettings?.notifyEmail !== false;
    const notifySMS = adminSettings?.notifySMS !== false;

    let emailSent = false;
    let smsSent = false;

    // Send email reminder
    if (notifyEmail && booking.email) {
      try {
        const emailHtml = `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #7c3aed; text-align: center;">Appointment Reminder</h2>
            <div style="background-color: #f9fafb; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="color: #1f2937; margin-bottom: 15px;">Appointment Details</h3>
              <p><strong>Service:</strong> ${booking.service}</p>
              <p><strong>Date:</strong> ${bookingDate.toLocaleDateString()}</p>
              <p><strong>Time:</strong> ${booking.time}</p>
              <p><strong>Price:</strong> $${booking.price || 'N/A'}</p>
              ${booking.notes ? `<p><strong>Notes:</strong> ${booking.notes}</p>` : ''}
            </div>
            <div style="text-align: center; padding: 20px; background-color: #7c3aed; color: white; border-radius: 8px;">
              <p>We look forward to seeing you!</p>
              <p style="margin-top: 10px; font-size: 14px;">If you need to reschedule or cancel, please contact us as soon as possible.</p>
            </div>
          </div>
        `;

        await transporter.sendMail({
          from: process.env.EMAIL_USER,
          to: booking.email,
          subject: `Appointment Reminder - ${booking.service}`,
          html: emailHtml,
        });

        emailSent = true;
      } catch (emailError) {
        console.error('Error sending email reminder:', emailError);
      }
    }

    // Send SMS reminder
    if (notifySMS && booking.phone) {
      try {
        const smsMessage = `Reminder: You have an appointment for ${booking.service} on ${bookingDate.toLocaleDateString()} at ${booking.time}. See you soon!`;
        
        await twilioClient.messages.create({
          body: smsMessage,
          from: process.env.TWILIO_PHONE_NUMBER,
          to: booking.phone,
        });

        smsSent = true;
      } catch (smsError) {
        console.error('Error sending SMS reminder:', smsError);
      }
    }

    // Update booking to mark reminder as sent
    await db.collection('bookings').updateOne(
      { _id: new ObjectId(bookingId) },
      { 
        $set: { 
          reminderSent: true,
          reminderSentAt: new Date(),
          updatedAt: new Date()
        } 
      }
    );

    // Log the notification
    await db.collection('notifications').insertOne({
      type: 'reminder',
      bookingId: new ObjectId(bookingId),
      emailSent,
      smsSent,
      createdAt: new Date()
    });

    return NextResponse.json({
      success: true,
      message: 'Reminder sent successfully',
      emailSent,
      smsSent
    });

  } catch (error) {
    console.error('Error sending reminder:', error);
    
    return NextResponse.json({
      success: false,
      message: 'Failed to send reminder'
    }, { status: 500 });
  }
}