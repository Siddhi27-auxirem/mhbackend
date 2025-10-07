const LessonService = require("./lesson.service");

// Lessons
exports.createLesson = async (req, res) => {
  try {
    const lesson = await LessonService.createLesson(req.body);
    res.json({ success: true, lesson });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.getLessonsBySubject = async (req, res) => {
  try {
    const lessons = await LessonService.getLessonsBySubject(req.params.subjectId);
    res.json({ success: true, lessons });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.getLessonById = async (req, res) => {
  try {
    const lesson = await LessonService.getLessonById(req.params.lessonId);
    res.json({ success: true, lesson });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.updateLesson = async (req, res) => {
  try {
    const lesson = await LessonService.updateLesson(req.params.lessonId, req.body);
    res.json({ success: true, lesson });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.deleteLesson = async (req, res) => {
  try {
    await LessonService.deleteLesson(req.params.lessonId);
    res.json({ success: true, message: "Lesson deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// Attachments
exports.addAttachment = async (req, res) => {
  try {
    const attachment = await LessonService.addAttachment(req.params.lessonId, req.body);
    res.json({ success: true, attachment });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.getAttachments = async (req, res) => {
  try {
    const attachments = await LessonService.getAttachments(req.params.lessonId);
    res.json({ success: true, attachments });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.updateAttachment = async (req, res) => {
  try {
    const attachment = await LessonService.updateAttachment(req.params.attachmentId, req.body);
    res.json({ success: true, attachment });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.deleteAttachment = async (req, res) => {
  try {
    await LessonService.deleteAttachment(req.params.attachmentId);
    res.json({ success: true, message: "Attachment deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// Quizzes
exports.addQuiz = async (req, res) => {
  try {
    const quiz = await LessonService.addQuiz(req.params.lessonId, req.body);
    res.json({ success: true, quiz });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.getQuizzes = async (req, res) => {
  try {
    const quizzes = await LessonService.getQuizzes(req.params.lessonId);
    res.json({ success: true, quizzes });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.updateQuiz = async (req, res) => {
  try {
    const quiz = await LessonService.updateQuiz(req.params.quizId, req.body);
    res.json({ success: true, quiz });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.deleteQuiz = async (req, res) => {
  try {
    await LessonService.deleteQuiz(req.params.quizId);
    res.json({ success: true, message: "Quiz deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
