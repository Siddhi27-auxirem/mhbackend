const express = require('express');
const router = express.Router();
const applicationController = require('./application.controller');
const { authenticate, authorizeRoles } = require('../../../middlewares/auth.middleware');
const JobModel = require('../jobs/job.model');


// ========================
// User Actions
// ========================  

// Apply for a job
router.post('/:jobId/apply', authenticate, authorizeRoles('user'), applicationController.applyForJob);

// View all applications of the logged-in user
router.get('/user/applications', authenticate, authorizeRoles('user'), applicationController.getMyApplications);

// Withdraw an application
router.delete('/:applicationId/withdraw', authenticate, authorizeRoles('user'), applicationController.withdrawApplication);

// ========================
// Employer/Admin Actions
// ========================

// View all applications for a specific job
router.get('/:jobId/applications', authenticate, authorizeRoles('admin', 'employer'), applicationController.getApplicationsForJob);

//fetch all applications**
router.get('/', authenticate, authorizeRoles('admin', 'employer'), applicationController.getAllApplications);

// Update application status (accept/reject)
router.put('/:applicationId/status', authenticate, authorizeRoles('admin', 'employer'), applicationController.updateApplicationStatus);

module.exports = router;
