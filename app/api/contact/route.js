import { NextResponse } from "next/server";
import { transporter, mailOptions } from "@/config/nodemailer"; // Adjust path if needed

// Define required fields for the form
const CONTACT_MESSAGE_FIELDS = {
  name: "Name",
  email: "Email",
  message: "Message",
  subject: "Subject",
};

// Helper function to validate request body
const validateRequestBody = (data) => {
  const errors = [];
  if (!data.name) errors.push("Name is required.");
  if (!data.email) errors.push("Email is required.");
  if (!data.subject) errors.push("Subject is required.");
  if (!data.message) errors.push("Message is required.");
  return errors;
};

const generateEmailContent = (data) => {
  const stringData = Object.entries(data).reduce(
    (str, [key, val]) =>
      (str += `${CONTACT_MESSAGE_FIELDS[key]}: \n${val} \n \n`),
    ""
  );

  const htmlData = Object.entries(data).reduce((str, [key, val]) => {
    if (key === "subject") return str;
    return (str += `
      <h4 class="form-heading" align="left">${CONTACT_MESSAGE_FIELDS[key]}</h4>
      <p class="form-answer" align="left">${val}</p>
    `);
  }, "");

  return {
    text: stringData,
    html: `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <title>New Contact Message</title>
        <meta charset="utf-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <style>
          body { font-family: Arial, sans-serif; background-color: #f4f4f4; margin: 0; padding: 0; }
          .email-container { max-width: 600px; margin: 20px auto; background: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 0 10px rgba(0, 0, 0, 0.1); }
          .header { text-align: center; padding: 20px; background: linear-gradient(135deg, #3b82f6 0%, #22c55e 100%); }
          .header img { width: 150px; height: auto; }
          .content { padding: 20px; }
          .form-heading { color: #3b82f6; font-size: 18px; margin: 8px 0; font-weight: 600; }
          .form-answer { color: #555; font-size: 16px; margin-bottom: 20px; }
          .footer { text-align: center; color: #888; font-size: 14px; padding: 10px 20px; background-color: #f4f4f4; }
        </style>
      </head>
      <body>
        <div class="email-container">
          <!-- Header with Logo --> 
          <div class="header">
            <img src="/images/gfm-logo.png" alt="Company Logo" />
          </div>
          
          <!-- Content -->
          <div class="content">
            <h2 style="color: #333; text-align: center;">New Contact Message</h2>
            ${htmlData}
          </div>

          <!-- Footer -->
          <div class="footer">
            <p>Thank you for contacting us!</p>
            <p>&copy; ${new Date().getFullYear()} GFM. All Rights Reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `,
  };
};

export async function POST(request) {
  try {
    // Parse JSON body
    const data = await request.json();

    // Validate the input
    const errors = validateRequestBody(data);
    if (errors.length > 0) {
      return NextResponse.json({ success: false, errors }, { status: 400 });
    }

    // Send email
    const emailContent = generateEmailContent(data);

    await transporter.sendMail({
      ...mailOptions,
      subject: data.subject,
      ...emailContent,
    });

    // Success response
    return NextResponse.json({ success: true, message: "Email sent successfully!" }, { status: 200 });
  } catch (error) {
    console.error("Email sending error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to send email." },
      { status: 500 }
    );
  }
}