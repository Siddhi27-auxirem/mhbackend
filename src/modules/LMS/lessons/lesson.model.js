const db = require("../../../../config/db"); // your database connection

// Lessons
const LessonModel = {
  createLesson: async (data) => {
    const { subject_id, title, description, order_no } = data;
    const [result] = await db.query(
      `INSERT INTO lessons (subject_id, title, description, order_no) VALUES (?, ?, ?, ?)`,
      [String(subject_id), title, description || "", order_no || 0] // subject_id as string
    );
    return { id: result.insertId, ...data };
  },

  getLessonsBySubject: async (subjectId) => {
    const [rows] = await db.query(
      `SELECT * FROM lessons WHERE subject_id = ?`,
      [String(subjectId)] // ensure string
    );
    return rows;
  },

  getLessonById: async (lessonId) => {
    const [rows] = await db.query(`SELECT * FROM lessons WHERE id = ?`, [lessonId]);
    return rows[0];
  },

  updateLesson: async (lessonId, data) => {
    const { subject_id, title, description, order_no } = data;
    await db.query(
      `UPDATE lessons SET subject_id = ?, title = ?, description = ?, order_no = ? WHERE id = ?`,
      [subject_id ? String(subject_id) : undefined, title, description || "", order_no || 0, lessonId]
    );
    return { id: lessonId, ...data };
  },

  deleteLesson: async (lessonId) => {
    await db.query(`DELETE FROM lessons WHERE id = ?`, [lessonId]);
  },
};

// Lesson Attachments
const AttachmentModel = {
  addAttachment: async (lessonId, data) => {
    const { type, url, title } = data;
    const [result] = await db.query(
      `INSERT INTO lesson_attachments (lesson_id, type, url, title) VALUES (?, ?, ?, ?)`,
      [lessonId, type, url, title || null]
    );
    return { id: result.insertId, lesson_id: lessonId, ...data };
  },

  getAttachments: async (lessonId) => {
    const [rows] = await db.query(`SELECT * FROM lesson_attachments WHERE lesson_id = ?`, [lessonId]);
    return rows;
  },

  updateAttachment: async (attachmentId, data) => {
    const { type, url, title } = data;
    await db.query(
      `UPDATE lesson_attachments SET type = ?, url = ?, title = ? WHERE id = ?`,
      [type, url, title || null, attachmentId]
    );
    return { id: attachmentId, ...data };
  },

  deleteAttachment: async (attachmentId) => {
    await db.query(`DELETE FROM lesson_attachments WHERE id = ?`, [attachmentId]);
  },
};

// Lesson Quizzes
const QuizModel = {
  addQuiz: async (lessonId, data) => {
    const { question, options, correct_option } = data;
    const [result] = await db.query(
      `INSERT INTO lesson_quizzes (lesson_id, question, options, correct_option) VALUES (?, ?, ?, ?)`,
      [lessonId, question, JSON.stringify(options), correct_option]
    );
    return { id: result.insertId, lesson_id: lessonId, ...data };
  },

  getQuizzes: async (lessonId) => {
    const [rows] = await db.query(`SELECT * FROM lesson_quizzes WHERE lesson_id = ?`, [lessonId]);
    return rows.map(row => ({ ...row, options: JSON.parse(row.options) }));
  },

  updateQuiz: async (quizId, data) => {
    const { question, options, correct_option } = data;
    await db.query(
      `UPDATE lesson_quizzes SET question = ?, options = ?, correct_option = ? WHERE id = ?`,
      [question, JSON.stringify(options), correct_option, quizId]
    );
    return { id: quizId, ...data };
  },

  deleteQuiz: async (quizId) => {
    await db.query(`DELETE FROM lesson_quizzes WHERE id = ?`, [quizId]);
  },
};

module.exports = { LessonModel, AttachmentModel, QuizModel };
