require('dotenv').config();
const NotificationService = require('./src/modules/notifications/notification.service');
// console.log({
//   SMTP_EMAIL: process.env.SMTP_EMAIL,
//   SMTP_PASSWORD: process.env.SMTP_PASSWORD,
//   DB_USER: process.env.DB_USER
// });

const testUser = {
  id: 2,
  email: 'talekarsiddhi745@gmail.com', // Replace with your email
  phone: '+91 9834897030',           // Replace with your phone
};

(async () => {
  try {
    await NotificationService.sendEmail(
      testUser,
      'SMTP Test Email',
      'This is a test email sent using Gmail SMTP and Node.js.'
    );
    console.log('✅ Email test completed successfully');
  } catch (err) {
    console.error('❌ Email test failed:', err.message);
  }
})();
