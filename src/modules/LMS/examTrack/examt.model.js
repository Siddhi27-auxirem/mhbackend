const db = require('../../../../config/db');

const ExamTrackModel = {
  getAll: async () => {
    const [rows] = await db.execute("SELECT * FROM exam_tracks");
    return rows;
  },

  create: async (track) => {
    const { slug, name, description, category, subjects, total_duration, exam_date } = track;
    const [result] = await db.execute(
      "INSERT INTO exam_tracks (slug, name, description, category, subjects, total_duration, exam_date) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [slug, name, description, category, JSON.stringify(subjects), total_duration, exam_date]
    );
    return result;
  }
};

module.exports = ExamTrackModel;
