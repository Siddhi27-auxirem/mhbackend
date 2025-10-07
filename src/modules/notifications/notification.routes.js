const express = require('express');
const router = express.Router();
const NotificationController = require('./notification.controller');
const notificationValidator = require('./notification.validator');
const { authenticate, authorizeRoles } = require('../../../middlewares/auth.middleware');

// Get logged-in user's notifications
router.get('/', authenticate, NotificationController.getUserNotifications);

// Mark notification as read
router.put('/:notificationId/read', authenticate, NotificationController.markNotificationAsRead);

// Delete notification
router.delete('/:notificationId', authenticate, NotificationController.deleteNotification);

// Admin sends manual notifications
router.post(
  '/send',
  authenticate,
  authorizeRoles('admin'),
  notificationValidator,
  NotificationController.sendManualNotification
);

module.exports = router;

