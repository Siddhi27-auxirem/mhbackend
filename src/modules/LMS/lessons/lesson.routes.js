const express = require("express");
const router = express.Router();
const LessonController = require("./lesson.controller");
const { authenticate, authorizeRoles } = require("../../../../middlewares/auth.middleware");
const { validateLesson, validateAttachment, validateQuiz } = require("./lesson.validator");

// Lessons
router.post(
  "/",
  authenticate,
  authorizeRoles("admin"),
  validateLesson,
  LessonController.createLesson
);

router.get(
  "/subject/:subjectId",
  authenticate,
  authorizeRoles("admin", "user"),
  LessonController.getLessonsBySubject
);

router.get(
  "/:lessonId",
  authenticate,
  authorizeRoles("admin", "user"),
  LessonController.getLessonById
);

router.put(
  "/:lessonId",
  authenticate,
  authorizeRoles("admin"),
  validateLesson,
  LessonController.updateLesson
);

router.delete(
  "/:lessonId",
  authenticate,
  authorizeRoles("admin"),
  LessonController.deleteLesson
);

// Attachments
router.post(
  "/:lessonId/attachments",
  authenticate,
  authorizeRoles("admin"),
  validateAttachment,
  LessonController.addAttachment
);

router.get(
  "/:lessonId/attachments",
  authenticate,
  authorizeRoles("admin", "user"),
  LessonController.getAttachments
);

router.put(
  "/attachments/:attachmentId",
  authenticate,
  authorizeRoles("admin"),
  validateAttachment,
  LessonController.updateAttachment
);

router.delete(
  "/attachments/:attachmentId",
  authenticate,
  authorizeRoles("admin"),
  LessonController.deleteAttachment
);

// Quizzes
router.post(
  "/:lessonId/quizzes",
  authenticate,
  authorizeRoles("admin"),
  validateQuiz,
  LessonController.addQuiz
);

router.get(
  "/:lessonId/quizzes",
  authenticate,
  authorizeRoles("admin", "user"),
  LessonController.getQuizzes
);

router.put(
  "/quizzes/:quizId",
  authenticate,
  authorizeRoles("admin"),
  validateQuiz,
  LessonController.updateQuiz
);

router.delete(
  "/quizzes/:quizId",
  authenticate,
  authorizeRoles("admin"),
  LessonController.deleteQuiz
);

module.exports = router;
