import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();

    // Validate required fields
    const { name, email, subject, message } = data;

    if (!name || !email || !subject || !message) {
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

    // Validate message length
    if (message.length < 10) {
      return NextResponse.json(
        { error: 'Message must be at least 10 characters' },
        { status: 400 }
      );
    }

    // Here you would:
    // 1. Save to database
    // 2. Send confirmation email to user
    // 3. Send notification email to support team
    // 4. Add to CRM system
    // 5. Create support ticket

    // Example with SendGrid (commented out - uncomment when ready)
    /*
    const sgMail = require('@sendgrid/mail');
    sgMail.setApiKey(process.env.SENDGRID_API_KEY);

    // Send to user
    const userMsg = {
      to: email,
      from: process.env.SENDGRID_FROM_EMAIL,
      subject: 'We received your message',
      html: `
        <h2>Thank you for reaching out!</h2>
        <p>We've received your message and will get back to you as soon as possible.</p>
        <p><strong>Subject:</strong> ${subject}</p>
      `,
    };

    // Send to admin
    const adminMsg = {
      to: process.env.SENDGRID_TO_EMAIL,
      from: process.env.SENDGRID_FROM_EMAIL,
      subject: `New Contact Form Submission: ${subject}`,
      html: `
        <h2>New Message from ${name}</h2>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    };

    await Promise.all([
      sgMail.send(userMsg),
      sgMail.send(adminMsg),
    ]);
    */

    return NextResponse.json(
      {
        success: true,
        message: 'Message sent successfully. We will contact you shortly.',
        ticketId: `TKT_${Date.now()}`,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contact Form API Error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
