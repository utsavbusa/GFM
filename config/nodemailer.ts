import nodemailer from "nodemailer";


export const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465, // Use 465 for SSL, or 587 for TLS
  secure: true,
  service: "gmail",
  auth: {
    user: 'harshil9915vasoya@gmail.com',
    pass: 'fiummkhswgxudiso',
  },
});

export const mailOptions = {
  from: `"GFM" harshil9915vasoya@gmail.com`,
  to: "Info@econestsolutions.co.in",
};