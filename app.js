// src/app.js
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');


const { errorHandler } = require('./middlewares/error.middleware');

// Import routes
const jobRoutes = require('./src/modules/jobs/job.routes');
const userRoutes = require('./src/modules/users/user.routes');
const authRoutes = require('./src/modules/auth/auth.routes');
const examRoutes = require('./src/modules/LMS/examTrack/examt.routes');
const courseRoutes = require('./src/modules/LMS/courses/course.routes');
const contentRoutes = require('./src/modules/content/content.routes');
const applicationRoutes = require('./src/modules/application/application.routes');
const lessonsRoutes = require('./src/modules/LMS/lessons/lesson.routes');
// const caRoutes = require('./src/modules/currentAffairs/ca.routes');
// const magazinesRoutes = require('./src/modules/magazines/magazine.routes');
// const mentorRoutes = require('./src/modules/mentorships/mentor.routes');
const notificationRoutes = require('./src/modules/notifications/notification.routes');
// const paymentRoutes = require('./src/modules/payment/payment.routes');
// const materialRoutes = require('./src/modules/LMS/studymaterial/material.routes');

const app = express();

// ===== Middlewares =====
app.use(cors()); // Enable CORS for frontend connection
app.use(express.json()); // Parse incoming JSON
app.use(express.urlencoded({ extended: true })); // Parse form-data
app.use(morgan('dev')); // HTTP request logging

// ===== Health Check Route =====
app.get('/', (req, res) => {
  res.status(200).json({ message: 'Job Portal API is running 🚀' });
});

// ===== Mount Module Routes =====
app.use('/api/jobs', jobRoutes);
app.use('/api/users', userRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/examtracks', examRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/content', contentRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/lessons', lessonsRoutes);
// app.use('/api/currentAffairs',caRoutes);
// app.use('/api/magazines', magazinesRoutes);
// app.use('/api/mentorships', mentorRoutes);
app.use('/api/notification', notificationRoutes);
// app.use('/api/payment', paymentRoutes);
// app.use('/api/studymaterial', materialRoutes);
// ===== Global Error Handler =====
app.use(errorHandler);


// Export app for server.js
module.exports = app;