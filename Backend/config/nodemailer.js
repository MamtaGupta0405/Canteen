import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const transporter = nodemailer.createTransport({
  host: "smtp-relay.brevo.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.BREVO_SMTP_LOGIN,
    pass: process.env.BREVO_SMTP_KEY,
  },
});

// html optional hai, text fallback ke liye rakha hai
const sendEmail = async (to, subject, text, html) => {
  try {
    await transporter.sendMail({
      from: `"CampusBite" <${process.env.SENDER_EMAIL}>`,
      to,
      subject,
      text,
      html,
    });
    return true;
  } catch (error) {
    console.log("Email sending error:", error);
    return false;
  }
};

export default sendEmail;
