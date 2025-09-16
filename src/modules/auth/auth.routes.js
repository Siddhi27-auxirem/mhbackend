// const express = require('express');
// const router = express.Router();
// const authController = require('./auth.controller');

// router.post('/login', authController.login);
// router.post('/register', authController.register);
// router.post('/logout', authController.logout);
// router.post('/reset-password', authController.resetPassword);
// router.post('verify-email/:id', authController.verifyEmail);

// module.exports = router;

const express = require('express');
const router = express.Router();
const AuthController = require('./auth.controller');
const { verifyToken } = require('../../../middlewares/auth.middleware');
const { roleCheck } = require('../../../middlewares/permission.middleware');

// Self registration for jobseekers or normal users
router.post('/register', AuthController.registerSelf);

// Admin can create any type of user (admin, employer, jobseeker, user)
router.post('/admin/register', verifyToken, roleCheck(['admin']), AuthController.registerByAdmin);

// Login route
router.post('/login', AuthController.login);

// Logged-in user can view their own profile
router.get('/profile', verifyToken, AuthController.getProfile);

module.exports = router;
