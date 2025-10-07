const express = require('express');
const router = express.Router();
const CourseController = require('./course.controller');
const { authenticate, authorizeRoles } = require('../../../../middlewares/auth.middleware');

// === CREATE === (Admin + Employer)
router.post(
    '/tracks',
    authenticate,
    authorizeRoles('admin', 'employer'),
    CourseController.createTrack
);

router.post(
    '/subjects',
    authenticate,
    authorizeRoles('admin', 'employer'),
    CourseController.createSubject
);

router.post(
    '/syllabus',
    authenticate,
    authorizeRoles('admin', 'employer'),
    CourseController.createSyllabus
);

// === READ === (Admin + Employer + User)
router.get(
    '/tracks',
    authenticate,
    authorizeRoles('admin', 'employer', 'user'),
    CourseController.getTracks
);

router.get(
    '/tracks/:trackId/subjects',
    authenticate,
    authorizeRoles('admin', 'employer', 'user'),
    CourseController.getSubjectsByTrack
);

router.get(
    '/subjects/:subjectId/syllabus',
    authenticate,
    authorizeRoles('admin', 'employer', 'user'),
    CourseController.getSyllabusBySubject
);

// === UPDATE === (Admin + Employer)
router.put(
    '/tracks/:id',
    authenticate,
    authorizeRoles('admin', 'employer'),
    CourseController.updateTrack
);

router.put(
    '/subjects/:id',
    authenticate,
    authorizeRoles('admin', 'employer'),
    CourseController.updateSubject
);

router.put(
    '/syllabus/:id',
    authenticate,
    authorizeRoles('admin', 'employer'),
    CourseController.updateSyllabus
);

// === DELETE === (Admin + Employer)
router.delete(
    '/tracks/:id',
    authenticate,
    authorizeRoles('admin', 'employer'),
    CourseController.deleteTrack
);

router.delete(
    '/subjects/:id',
    authenticate,
    authorizeRoles('admin', 'employer'),
    CourseController.deleteSubject
);

router.delete(
    '/syllabus/:id',
    authenticate,
    authorizeRoles('admin', 'employer'),
    CourseController.deleteSyllabus
);

module.exports = router;
