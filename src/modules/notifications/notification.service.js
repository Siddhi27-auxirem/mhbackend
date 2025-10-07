const nodemailer = require("nodemailer");
const twilio = require("twilio");
const NotificationModel = require("./notification.model");

// Twilio config (SMS + WhatsApp)
const twilioClient = twilio(
  process.env.TWILIO_SID,
  process.env.TWILIO_AUTH_TOKEN
);

const NotificationService = {
  // Send Email Notification
  sendEmail: async (user, subject, message) => {
    try {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: process.env.SMTP_EMAIL,
          pass: process.env.SMTP_PASSWORD,
        },
      });

      const info = await transporter.sendMail({
        from: process.env.SMTP_EMAIL,
        to: user.email,
        subject,
        text: message,
      });

      console.log("✅ Email sent successfully:", info.messageId);

      // Save in DB
      await NotificationModel.create(user.id, "email", message);

      return info; // <-- return info so testNotification.js can use it
    } catch (error) {
      console.error("❌ Error sending email:", error.message);
      throw error;
    }
  },

  // Send SMS Notification
  sendSMS: async (user, message) => {
    await twilioClient.messages.create({
      body: message,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: user.phone,
    });

    await NotificationModel.create(user.id, "sms", message);
  },

  // Send WhatsApp Notification
  sendWhatsApp: async (user, message) => {
    await twilioClient.messages.create({
      body: message,
      from: `whatsapp:${process.env.TWILIO_WHATSAPP_NUMBER}`,
      to: `whatsapp:${user.phone}`,
    });

    await NotificationModel.create(user.id, "whatsapp", message);
  },

  // Trigger all notification channels for a user
  sendAll: async (user, message) => {
    await NotificationService.sendEmail(user, "Job Update", message);
    await NotificationService.sendSMS(user, message);
    await NotificationService.sendWhatsApp(user, message);
  },
};

module.exports = NotificationService;
