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
    const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000);

    // Find completed appointments from yesterday that haven't received follow-up
    const completedAppointments = await db.collection('bookings').find({
      date: {
        $gte: yesterday.toISOString().split('T')[0],
        $lt: now.toISOString().split('T')[0]
      },
      status: 'Completed',
      followUpSent: { $ne: true }
    }).toArray();

    let followUpsSent = 0;

    // Send follow-up messages
    for (const booking of completedAppointments) {
      try {
        // Send thank you email
        const emailContent = `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="background-color: #8B4513; color: white; padding: 20px; text-align: center; border-radius: 10px 10px 0 0;">
              <h1 style="margin: 0; font-size: 24px;">Thank You!</h1>
            </div>
            <div style="background-color: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px;">
              <h2 style="color: #333; margin-top: 0;">Dear ${booking.name},</h2>
              <p style="font-size: 16px; line-height: 1.6;">
                Thank you for choosing our services! We hope you had a wonderful experience with your recent ${booking.service} appointment.
              </p>
              <div style="background-color: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #8B4513;">
                <p style="margin: 5px 0;"><strong>Service:</strong> ${booking.service}</p>
                <p style="margin: 5px 0;"><strong>Date:</strong> ${new Date(booking.date).toLocaleDateString()}</p>
                <p style="margin: 5px 0;"><strong>Time:</strong> ${booking.time}</p>
              </div>
              <div style="background-color: #e8f5e8; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <h3 style="color: #2d5a2d; margin-top: 0;">We'd Love Your Feedback!</h3>
                <p style="color: #2d5a2d; margin-bottom: 15px;">
                  Your opinion matters to us. Please take a moment to share your experience:
                </p>
                <div style="text-align: center;">
                  <a href="${process.env.NEXT_PUBLIC_URL}/feedback?booking=${booking._id}" 
                     style="background-color: #8B4513; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; display: inline-block;">
                    Leave Feedback
                  </a>
                </div>
              </div>
              <p style="font-size: 16px; line-height: 1.6;">
                We look forward to serving you again in the future. If you have any questions or would like to book your next appointment, please don't hesitate to contact us.
              </p>
              <div style="text-align: center; margin-top: 30px;">
                <p style="color: #666; font-size: 14px;">
                  Best regards,<br>
                  The Thrive Vitality Team
                </p>
              </div>
            </div>
          </div>
        `;

        await transporter.sendMail({
          from: process.env.EMAIL_USER,
          to: booking.email,
          subject: 'Thank You for Your Visit!',
          html: emailContent
        });

        // Mark follow-up as sent
        await db.collection('bookings').updateOne(
          { _id: booking._id },
          { 
            $set: { 
              followUpSent: true,
              followUpSentAt: new Date()
            } 
          }
        );

        // Log the notification
        await db.collection('notifications').insertOne({
          type: 'email',
          recipient: booking.email,
          subject: 'Thank You for Your Visit!',
          message: emailContent,
          status: 'sent',
          bookingId: booking._id,
          notificationType: 'follow_up',
          createdAt: new Date(),
          sentAt: new Date()
        });

        followUpsSent++;
        console.log(`Follow-up sent to ${booking.email}`);

      } catch (error) {
        console.error(`Failed to send follow-up to ${booking.email}:`, error);
      }
    }

    // Also check for no-show appointments (appointments from yesterday that weren't completed)
    const noShowAppointments = await db.collection('bookings').find({
      date: {
        $gte: yesterday.toISOString().split('T')[0],
        $lt: now.toISOString().split('T')[0]
      },
      status: 'Confirmed', // Was confirmed but not completed
      followUpSent: { $ne: true }
    }).toArray();

    // Send no-show follow-up messages
    for (const booking of noShowAppointments) {
      try {
        const emailContent = `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="background-color: #8B4513; color: white; padding: 20px; text-align: center; border-radius: 10px 10px 0 0;">
              <h1 style="margin: 0; font-size: 24px;">We Missed You!</h1>
            </div>
            <div style="background-color: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px;">
              <h2 style="color: #333; margin-top: 0;">Dear ${booking.name},</h2>
              <p style="font-size: 16px; line-height: 1.6;">
                We noticed you weren't able to make it to your scheduled appointment yesterday. We hope everything is okay!
              </p>
              <div style="background-color: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #8B4513;">
                <p style="margin: 5px 0;"><strong>Missed Service:</strong> ${booking.service}</p>
                <p style="margin: 5px 0;"><strong>Scheduled Date:</strong> ${new Date(booking.date).toLocaleDateString()}</p>
                <p style="margin: 5px 0;"><strong>Scheduled Time:</strong> ${booking.time}</p>
              </div>
              <div style="background-color: #fff3cd; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <h3 style="color: #856404; margin-top: 0;">Ready to Reschedule?</h3>
                <p style="color: #856404; margin-bottom: 15px;">
                  We'd love to see you! Book your next appointment:
                </p>
                <div style="text-align: center;">
                  <a href="${process.env.NEXT_PUBLIC_URL}/booking" 
                     style="background-color: #8B4513; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; display: inline-block;">
                    Book Now
                  </a>
                </div>
              </div>
              <p style="font-size: 16px; line-height: 1.6;">
                If you need to reschedule or have any questions, please feel free to contact us. We're here to help!
              </p>
            </div>
          </div>
        `;

        await transporter.sendMail({
          from: process.env.EMAIL_USER,
          to: booking.email,
          subject: 'We Missed You - Let\'s Reschedule!',
          html: emailContent
        });

        // Mark follow-up as sent
        await db.collection('bookings').updateOne(
          { _id: booking._id },
          { 
            $set: { 
              followUpSent: true,
              followUpSentAt: new Date(),
              followUpType: 'no_show'
            } 
          }
        );

        // Log the notification
        await db.collection('notifications').insertOne({
          type: 'email',
          recipient: booking.email,
          subject: 'We Missed You - Let\'s Reschedule!',
          message: emailContent,
          status: 'sent',
          bookingId: booking._id,
          notificationType: 'no_show_follow_up',
          createdAt: new Date(),
          sentAt: new Date()
        });

        followUpsSent++;
        console.log(`No-show follow-up sent to ${booking.email}`);

      } catch (error) {
        console.error(`Failed to send no-show follow-up to ${booking.email}:`, error);
      }
    }

    return NextResponse.json({
      success: true,
      message: `Follow-ups processed successfully. Sent ${followUpsSent} follow-ups.`,
      data: {
        followUpsSent,
        completedAppointments: completedAppointments.length,
        noShowAppointments: noShowAppointments.length
      }
    });

  } catch (error) {
    console.error('Follow-up processing error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to process follow-ups' },
      { status: 500 }
    );
  }
}