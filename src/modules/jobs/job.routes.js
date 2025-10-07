const express = require('express');
const router = express.Router();
const jobController = require('./job.controller');
const { authenticate, authorizeRoles } = require('../../../middlewares/auth.middleware');

// console.log('authenticate:', authenticate);
// console.log('authorizeRoles:', authorizeRoles);
// console.log('jobController:', jobController);


// ========================
// Public routes (anyone can access)
// ========================
router.get('/', jobController.list);       // List jobs with filters
router.get('/:id', jobController.getById); // Get a single job by ID

// ========================
// Protected routes (authenticated users)
// ========================

// Employers/admins create jobs
router.post('/', authenticate, authorizeRoles('admin', 'employer'), jobController.create);

// Employers/admins update or delete jobs
router.put('/:id', authenticate, authorizeRoles('admin', 'employer'), jobController.update);
router.delete('/:id', authenticate, authorizeRoles('admin', 'employer'), jobController.remove);

// ========================
// User dashboard actions (job seekers)
// ========================


// Get saved jobs (keep this first!)
router.get('/user/saved', authenticate, authorizeRoles('user'), jobController.getSavedJobs);

// Save/unsave jobs
router.post('/:id/save', authenticate, authorizeRoles('user'), jobController.saveJob);
router.delete('/:id/save', authenticate, authorizeRoles('user'), jobController.unsaveJob);

// Apply to jobs
// router.post('/:id/apply', authenticate, authorizeRoles('user'), jobController.apply);

// Subscribe to job alerts
router.post('/subscribe', authenticate, authorizeRoles('user'), jobController.subscribe);

// ========================
// Admin workflows
// ========================
router.post('/:id/approve', authenticate, authorizeRoles('admin'), jobController.approve);
router.post('/:id/reject', authenticate, authorizeRoles('admin'), jobController.reject);

module.exports = router;
