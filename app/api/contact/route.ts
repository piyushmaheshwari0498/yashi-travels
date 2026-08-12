import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { fullName, phone, email, service, destination, travelDate, message } = body;

    if (!fullName || !phone) {
      return NextResponse.json(
        { error: 'Full Name and Phone/WhatsApp Number are required.' },
        { status: 400 }
      );
    }

    const timestamp = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

    // Format for Excel/Google Sheets copy-paste CSV line:
    // Columns: [Submission Time, Full Name, Phone, Email, Service Requested, Destination, Travel Date, Notes/Message, Status, Contacted?, Follow-Up Date, Remarks]
    const excelCsvRow = `"${timestamp}","${fullName}","${phone}","${email || 'N/A'}","${service || 'General Inquiry'}","${destination || 'N/A'}","${travelDate || 'N/A'}","${(message || '').replace(/"/g, '""')}","New Inquiry","Pending","",""`;

    // 1. Send Email Notification if SMTP credentials exist in environment variables
    let emailSent = false;
    if (process.env.SMTP_USER && process.env.SMTP_PASS) {
      try {
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST || 'smtp.gmail.com',
          port: Number(process.env.SMTP_PORT) || 465,
          secure: true,
          auth: {
            user: process.env.SMTP_USER, // e.g. yashi.travels25@gmail.com
            pass: process.env.SMTP_PASS, // App Password
          },
        });

        const mailOptions = {
          from: `"Yashi Travels Website" <${process.env.SMTP_USER}>`,
          to: process.env.NOTIFICATION_EMAIL || 'yashi.travels25@gmail.com',
          subject: `✈️ New Travel Inquiry: ${fullName} (${service || 'General'})`,
          html: `
            <div style="font-family: Arial, sans-serif; padding: 20px; color: #1c242b; max-width: 600px; border: 1px solid #2b8998; border-radius: 8px;">
              <h2 style="color: #2b8998; border-bottom: 2px solid #c5a059; padding-bottom: 8px;">New Customer Inquiry - Yashi Travels</h2>
              <p><strong>Received At:</strong> ${timestamp}</p>
              
              <table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
                <tr><td style="padding: 8px; font-weight: bold; background: #f7f1e3;">Name:</td><td style="padding: 8px;">${fullName}</td></tr>
                <tr><td style="padding: 8px; font-weight: bold; background: #f7f1e3;">Phone / WhatsApp:</td><td style="padding: 8px;"><a href="https://wa.me/91${phone.replace(/\D/g, '')}">${phone}</a></td></tr>
                <tr><td style="padding: 8px; font-weight: bold; background: #f7f1e3;">Email:</td><td style="padding: 8px;">${email || 'Not provided'}</td></tr>
                <tr><td style="padding: 8px; font-weight: bold; background: #f7f1e3;">Service Requested:</td><td style="padding: 8px;">${service || 'General Travel Service'}</td></tr>
                <tr><td style="padding: 8px; font-weight: bold; background: #f7f1e3;">Destination:</td><td style="padding: 8px;">${destination || 'Not specified'}</td></tr>
                <tr><td style="padding: 8px; font-weight: bold; background: #f7f1e3;">Expected Travel Date:</td><td style="padding: 8px;">${travelDate || 'Not specified'}</td></tr>
                <tr><td style="padding: 8px; font-weight: bold; background: #f7f1e3;">Message / Special Requests:</td><td style="padding: 8px;">${message || 'None'}</td></tr>
              </table>

              <div style="margin-top: 20px; padding: 12px; background: #e6f4f6; border-left: 4px solid #2b8998; border-radius: 4px;">
                <strong>📊 Excel Copy-Paste Row:</strong><br/>
                <code style="font-size: 11px; word-break: break-all;">${excelCsvRow}</code>
              </div>
            </div>
          `,
        };

        await transporter.sendMail(mailOptions);
        emailSent = true;
      } catch (err) {
        console.error('Email sending error:', err);
      }
    }

    // 2. Optional Webhook to automatically append row to Google Sheets / Excel Webhook
    if (process.env.GOOGLE_SHEETS_WEBHOOK_URL) {
      try {
        await fetch(process.env.GOOGLE_SHEETS_WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            timestamp,
            fullName,
            phone,
            email,
            service,
            destination,
            travelDate,
            message,
            status: 'New Inquiry',
            contacted: 'Pending',
            excelCsvRow
          }),
        });
      } catch (webhookErr) {
        console.error('Webhook trigger error:', webhookErr);
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Inquiry submitted successfully! Our team at Yashi Travels will contact you shortly.',
      data: {
        timestamp,
        fullName,
        phone,
        email,
        service,
        destination,
        excelCsvRow
      },
      emailNotificationSent: emailSent
    });

  } catch (error) {
    console.error('Contact submission error:', error);
    return NextResponse.json(
      { error: 'An unexpected error occurred while processing your request.' },
      { status: 500 }
    );
  }
}
