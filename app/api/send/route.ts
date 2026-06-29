import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, subject, otherSubject, message } = body;

    // Validate request body fields
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "Name, email, subject, and message are required." },
        { status: 400 }
      );
    }

    // Retrieve environment variables
    const host = process.env.SMTP_HOST;
    const port = parseInt(process.env.SMTP_PORT || "587", 10);
    const secure = process.env.SMTP_SECURE === "true";
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;
    const to = process.env.SMTP_TO || "dreamsculptor1999@gmail.com";

    // Check if configuration is missing
    if (!host || !user || !pass) {
      return NextResponse.json(
        { error: "SMTP configuration is incomplete in the environment variables." },
        { status: 500 }
      );
    }

    // Create transporter
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: {
        user,
        pass,
      },
    });

    const emailSubject = `Portfolio Contact Form: ${subject}${
      otherSubject ? ` - ${otherSubject}` : ""
    }`;

    // Send email
    const info = await transporter.sendMail({
      from: `"Portfolio Contact Form" <${user}>`, // Fixed display name avoids email spoofing spam triggers
      to,
      replyTo: email, // Direct replies back to the user's email
      subject: emailSubject,
      text: `New Portfolio Inquiry\n\nFull Name: ${name}\nEmail: ${email}\nPractice Area: ${subject}${
        otherSubject ? ` (${otherSubject})` : ""
      }\n\nStatement of Case / Inquiry Details:\n${message}`,
      html: `
        <div style="font-family: 'Cormorant Garamond', Georgia, serif; line-height: 1.6; color: #222; max-width: 600px; margin: 0 auto; background-color: #faf9f6; border: 1px solid #e5e3dd; box-shadow: 0 4px 12px rgba(0,0,0,0.03);">
          <!-- Header Banner -->
          <div style="background-color: #0f1c3f; padding: 35px 30px; text-align: center; border-bottom: 3px solid #c5a880;">
            <h1 style="margin: 0; color: #fff; font-size: 24px; font-weight: 600; letter-spacing: 1px; font-family: 'Cormorant Garamond', Georgia, serif;">ADARSH JOHNSON</h1>
            <p style="margin: 5px 0 0 0; color: #c5a880; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 2px;">Chambers Legal Inquiry Intake</p>
          </div>
          
          <!-- Content Body -->
          <div style="padding: 40px 30px; font-family: Arial, sans-serif;">
            <p style="margin-top: 0; margin-bottom: 25px; font-size: 14px; color: #666; line-height: 1.6; font-style: italic;">
              You have received a new consultation request through your portfolio website. Below are the contact details and statement of facts provided:
            </p>
            
            <!-- Details Grid Table -->
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
              <tbody>
                <tr style="border-bottom: 1px solid #eae7e0;">
                  <td style="padding: 12px 0; width: 35%; font-weight: bold; font-size: 12px; text-transform: uppercase; color: #0f1c3f; letter-spacing: 0.5px;">Full Name</td>
                  <td style="padding: 12px 0; font-size: 14px; color: #333;">${name}</td>
                </tr>
                <tr style="border-bottom: 1px solid #eae7e0;">
                  <td style="padding: 12px 0; font-weight: bold; font-size: 12px; text-transform: uppercase; color: #0f1c3f; letter-spacing: 0.5px;">Email Address</td>
                  <td style="padding: 12px 0; font-size: 14px;"><a href="mailto:${email}" style="color: #1a56db; text-decoration: none; border-bottom: 1px solid #1a56db;">${email}</a></td>
                </tr>
                <tr style="border-bottom: 1px solid #eae7e0;">
                  <td style="padding: 12px 0; font-weight: bold; font-size: 12px; text-transform: uppercase; color: #0f1c3f; letter-spacing: 0.5px;">Practice Area</td>
                  <td style="padding: 12px 0; font-size: 14px; color: #333; font-weight: 500;">${subject}${otherSubject ? ` (${otherSubject})` : ''}</td>
                </tr>
              </tbody>
            </table>
            
            <!-- Message Block -->
            <div style="margin-top: 10px;">
              <h3 style="margin: 0 0 10px 0; font-size: 12px; text-transform: uppercase; color: #0f1c3f; font-weight: bold; letter-spacing: 0.5px;">Statement of Facts / Case Inquiry</h3>
              <div style="background-color: #ffffff; border-left: 3px solid #c5a880; border-top: 1px solid #eae7e0; border-right: 1px solid #eae7e0; border-bottom: 1px solid #eae7e0; padding: 25px; box-shadow: 0 2px 4px rgba(0,0,0,0.01);">
                <p style="margin: 0; font-size: 14px; color: #2c3e50; white-space: pre-wrap; line-height: 1.7;">${message}</p>
              </div>
            </div>
          </div>
          
          <!-- Footer Branding -->
          <div style="background-color: #f1efe8; padding: 20px 30px; text-align: center; border-top: 1px solid #e5e3dd;">
            <p style="margin: 0; color: #777; font-size: 11px; line-height: 1.5;">
              This is a secure communication processed directly from your portfolio site.
            </p>
            <p style="margin: 5px 0 0 0; color: #999; font-size: 10px; text-transform: uppercase; letter-spacing: 1px;">
              Confidentiality Notice: This message contains privileged legal intake info.
            </p>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true, messageId: info.messageId });
  } catch (error: any) {
    console.error("Nodemailer Route Handler Error:", error);
    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
