const db = require('../../../config/db');

const NotificationModel = {
  // Create a new notification log
  create: async (userId, type, message) => {
    const [result] = await db.query(
      `INSERT INTO notifications (user_id, type, message, is_read, created_at)
       VALUES (?, ?, ?, 0, NOW())`,
      [userId, type, message]
    );
    return result.insertId;
  },

  // Get all notifications for a user
  getByUserId: async (userId) => {
    const [rows] = await db.query(
      `SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC`,
      [userId]
    );
    return rows;
  },

  // Mark notification as read
  markAsRead: async (notificationId) => {
    await db.query(
      `UPDATE notifications SET is_read = 1 WHERE id = ?`,
      [notificationId]
    );
    return true;
  },

  // Delete a notification
  delete: async (notificationId) => {
    await db.query(
      `DELETE FROM notifications WHERE id = ?`,
      [notificationId]
    );
    return true;
  }
};

module.exports = NotificationModel;
