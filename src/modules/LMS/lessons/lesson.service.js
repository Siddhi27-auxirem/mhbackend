const { LessonModel, AttachmentModel, QuizModel } = require("./lesson.model");

const LessonService = {
  // Lessons
  createLesson: (data) => LessonModel.createLesson(data),
  getLessonsBySubject: (subjectId) => LessonModel.getLessonsBySubject(subjectId),
  getLessonById: (lessonId) => LessonModel.getLessonById(lessonId),
  updateLesson: (lessonId, data) => LessonModel.updateLesson(lessonId, data),
  deleteLesson: (lessonId) => LessonModel.deleteLesson(lessonId),

  // Attachments
  addAttachment: (lessonId, data) => AttachmentModel.addAttachment(lessonId, data),
  getAttachments: (lessonId) => AttachmentModel.getAttachments(lessonId),
  updateAttachment: (attachmentId, data) => AttachmentModel.updateAttachment(attachmentId, data),
  deleteAttachment: (attachmentId) => AttachmentModel.deleteAttachment(attachmentId),

  // Quizzes
  addQuiz: (lessonId, data) => QuizModel.addQuiz(lessonId, data),
  getQuizzes: (lessonId) => QuizModel.getQuizzes(lessonId),
  updateQuiz: (quizId, data) => QuizModel.updateQuiz(quizId, data),
  deleteQuiz: (quizId) => QuizModel.deleteQuiz(quizId),
};

module.exports = LessonService;
