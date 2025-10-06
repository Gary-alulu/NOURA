import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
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

    console.log('SMS reminder sent successfully to:', phone);
  } catch (error) {
    console.error('Error sending SMS reminder:', error);
  }
};

export async function POST(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const authKey = searchParams.get('key');

    // Simple authentication for cron job
    if (authKey !== process.env.CRON_SECRET_KEY) {
      return NextResponse.json({ 
        success: false, 
        error: 'Unauthorized' 
      }, { status: 401 });
    }

    const client = await connectToDatabase();
    const db = client.db('thrive-vitality');

    // Get current date and time
    const now = new Date();
    const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
    const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

    // Find appointments for tomorrow (24-hour reminder)
    const tomorrowAppointments = await db.collection('bookings').find({
      date: {
        $gte: tomorrow.toISOString().split('T')[0],
        $lt: new Date(tomorrow.getTime() + 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      },
      status: 'Confirmed',
      reminderSent24h: { $ne: true }
    }).toArray();

    // Find appointments for next week (1-week reminder)
    const nextWeekAppointments = await db.collection('bookings').find({
      date: {
        $gte: nextWeek.toISOString().split('T')[0],
        $lt: new Date(nextWeek.getTime() + 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      },
      status: 'Confirmed',
      reminderSent1w: { $ne: true }
    }).toArray();

    let remindersSent = 0;

    // Send 24-hour reminders
    for (const booking of tomorrowAppointments) {
      try {
        // Send email reminder
        const emailContent = `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="background-color: #8B4513; color: white; padding: 20px; text-align: center; border-radius: 10px 10px 0 0;">
              <h1 style="margin: 0; font-size: 24px;">Appointment Reminder</h1>
            </div>
            <div style="background-color: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px;">
              <h2 style="color: #333; margin-top: 0;">Hello ${booking.name}!</h2>
              <p style="font-size: 16px; line-height: 1.6;">
                This is a friendly reminder about your upcoming appointment:
              </p>
              <div style="background-color: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #8B4513;">
                <p style="margin: 5px 0;"><strong>Service:</strong> ${booking.service}</p>
                <p style="margin: 5px 0;"><strong>Date:</strong> ${new Date(booking.date).toLocaleDateString()}</p>
                <p style="margin: 5px 0;"><strong>Time:</strong> ${booking.time}</p>
                ${booking.notes ? `<p style="margin: 5px 0;"><strong>Notes:</strong> ${booking.notes}</p>` : ''}
              </div>
              <p style="font-size: 16px; line-height: 1.6;">
                Please arrive 10 minutes before your appointment time. If you need to reschedule or cancel, please contact us at least 24 hours in advance.
              </p>
              <div style="text-align: center; margin-top: 30px;">
                <p style="color: #666; font-size: 14px;">
                  Need to make changes? Contact us at ${process.env.ADMIN_PHONE || 'our office'}.
                </p>
              </div>
            </div>
          </div>
        `;

        await transporter.sendMail({
          from: process.env.EMAIL_USER,
          to: booking.email,
          subject: `Appointment Reminder - ${booking.service} Tomorrow`,
          html: emailContent
        });

        // Send SMS reminder (optional)
        try {
          await sendSMS(booking.phone, `Reminder: Your ${booking.service} appointment is tomorrow (${new Date(booking.date).toLocaleDateString()}) at ${booking.time}. Call us if you need to reschedule.`);
        } catch (smsError) {
          console.error('SMS reminder failed:', smsError);
        }

        // Mark reminder as sent
        await db.collection('bookings').updateOne(
          { _id: booking._id },
          { 
            $set: { 
              reminderSent24h: true,
              reminderSentAt24h: new Date()
            } 
          }
        );

        // Log the notification
        await db.collection('notifications').insertOne({
          type: 'email',
          recipient: booking.email,
          subject: `Appointment Reminder - ${booking.service} Tomorrow`,
          message: emailContent,
          status: 'sent',
          bookingId: booking._id,
          notificationType: '24h_reminder',
          createdAt: new Date(),
          sentAt: new Date()
        });

        remindersSent++;
        console.log(`24-hour reminder sent to ${booking.email}`);

      } catch (error) {
        console.error(`Failed to send 24-hour reminder to ${booking.email}:`, error);
      }
    }

    // Send 1-week reminders
    for (const booking of nextWeekAppointments) {
      try {
        const emailContent = `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="background-color: #8B4513; color: white; padding: 20px; text-align: center; border-radius: 10px 10px 0 0;">
              <h1 style="margin: 0; font-size: 24px;">Upcoming Appointment</h1>
            </div>
            <div style="background-color: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px;">
              <h2 style="color: #333; margin-top: 0;">Hello ${booking.name}!</h2>
              <p style="font-size: 16px; line-height: 1.6;">
                Your appointment is coming up next week:
              </p>
              <div style="background-color: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #8B4513;">
                <p style="margin: 5px 0;"><strong>Service:</strong> ${booking.service}</p>
                <p style="margin: 5px 0;"><strong>Date:</strong> ${new Date(booking.date).toLocaleDateString()}</p>
                <p style="margin: 5px 0;"><strong>Time:</strong> ${booking.time}</p>
              </div>
              <p style="font-size: 16px; line-height: 1.6;">
                We're looking forward to seeing you! Please make sure to add this to your calendar.
              </p>
            </div>
          </div>
        `;

        await transporter.sendMail({
          from: process.env.EMAIL_USER,
          to: booking.email,
          subject: `Appointment Reminder - ${booking.service} Next Week`,
          html: emailContent
        });

        // Mark reminder as sent
        await db.collection('bookings').updateOne(
          { _id: booking._id },
          { 
            $set: { 
              reminderSent1w: true,
              reminderSentAt1w: new Date()
            } 
          }
        );

        // Log the notification
        await db.collection('notifications').insertOne({
          type: 'email',
          recipient: booking.email,
          subject: `Appointment Reminder - ${booking.service} Next Week`,
          message: emailContent,
          status: 'sent',
          bookingId: booking._id,
          notificationType: '1w_reminder',
          createdAt: new Date(),
          sentAt: new Date()
        });

        remindersSent++;
        console.log(`1-week reminder sent to ${booking.email}`);

      } catch (error) {
        console.error(`Failed to send 1-week reminder to ${booking.email}:`, error);
      }
    }

    return NextResponse.json({
      success: true,
      message: `Reminders processed successfully. Sent ${remindersSent} reminders.`,
      data: {
        remindersSent,
        tomorrowAppointments: tomorrowAppointments.length,
        nextWeekAppointments: nextWeekAppointments.length
      }
    });

  } catch (error) {
    console.error('Reminder processing error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to process reminders' },
      { status: 500 }
    );
  }
}