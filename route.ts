import { NextRequest, NextResponse } from 'next/server';

// This is an example API route that handles consultation booking submissions
// You'll need to integrate this with your actual email service and database

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();

    // Validate required fields
    const { name, email, phone, service, preferredDate, preferredTime, message } = data;

    if (!name || !email || !phone || !service || !preferredDate || !preferredTime) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      );
    }

    // Here you would:
    // 1. Save to database
    // 2. Send confirmation email to user
    // 3. Send notification email to admin
    // 4. Create calendar event
    // 5. Trigger CRM integration

    // Example with SendGrid (commented out - uncomment when ready)
    /*
    const sgMail = require('@sendgrid/mail');
    sgMail.setApiKey(process.env.SENDGRID_API_KEY);

    const msg = {
      to: email,
      from: process.env.SENDGRID_FROM_EMAIL,
      subject: 'Consultation Booking Confirmation',
      html: `
        <h2>Thank you for booking a consultation!</h2>
        <p><strong>Service:</strong> ${service}</p>
        <p><strong>Date:</strong> ${preferredDate}</p>
        <p><strong>Time:</strong> ${preferredTime}</p>
        <p>We will contact you shortly to confirm your appointment.</p>
      `,
    };

    await sgMail.send(msg);
    */

    // Simulate success response
    return NextResponse.json(
      {
        success: true,
        message: 'Booking request received. We will contact you shortly.',
        bookingId: `BOOK_${Date.now()}`,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Booking API Error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
