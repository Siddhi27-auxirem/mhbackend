const NotificationModel = require('./notification.model');
const NotificationService = require('./notification.service');

const NotificationController = {
  // Get all notifications for a logged-in user
  getUserNotifications: async (req, res) => {
    try {
      const userId = req.user.id;
      const notifications = await NotificationModel.getByUserId(userId);
      res.status(200).json({ success: true, data: notifications });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  },

  // Mark a notification as read
  markNotificationAsRead: async (req, res) => {
    try {
      const { notificationId } = req.params;
      await NotificationModel.markAsRead(notificationId);
      res.status(200).json({ success: true, message: 'Notification marked as read' });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  },

  // Delete a notification
  deleteNotification: async (req, res) => {
    try {
      const { notificationId } = req.params;
      await NotificationModel.delete(notificationId);
      res.status(200).json({ success: true, message: 'Notification deleted' });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  },

  // Admin can send manual notifications to a user
  sendManualNotification: async (req, res) => {
    const { user, type, message } = req.body;

    try {
      if (type === 'email') {
        await NotificationService.sendEmail(user, 'Manual Notification', message);
      } else if (type === 'sms') {
        await NotificationService.sendSMS(user, message);
      } else if (type === 'whatsapp') {
        await NotificationService.sendWhatsApp(user, message);
      } else {
        return res.status(400).json({ success: false, message: 'Invalid type' });
      }

      res.status(200).json({ success: true, message: 'Notification sent successfully' });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }
};

module.exports = NotificationController;
