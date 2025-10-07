const db = require("../../../../config/db");

const CourseModel = {
  // === CREATE ===
   createTrack: async (name, description, duration, instructor, fees) => {
    const [result] = await db.query(
      "INSERT INTO tracks (name, description, duration, instructor, fees) VALUES (?, ?, ?, ?, ?)",
      [name, description, duration, instructor, fees]
    );
    return { id: result.insertId, name, description, duration, instructor, fees };
  },

  createSubject: async (
    trackId,
    name,
    description,
    totalLessons,
    completedLessons
  ) => {
    const id = "SUB" + Date.now(); // unique string ID
    const [result] = await db.query(
      "INSERT INTO subjects (id, track_id, name, description, total_lessons, completed_lessons) VALUES (?, ?, ?, ?, ?, ?)",
      [id, trackId, name, description, totalLessons, completedLessons]
    );
    return { id, trackId, name, description, totalLessons, completedLessons };
  },

  createSyllabus: async (subjectId, title, content) => {
    const [result] = await db.query(
      "INSERT INTO syllabus (subject_id, title, content) VALUES (?, ?, ?)",
      [subjectId, title, content]
    );
    return { id: result.insertId, subjectId, title, content };
  },

  // === READ ===
  getTracks: async () => {
    const [rows] = await db.query("SELECT * FROM tracks");
    return rows;
  },

  getSubjectsByTrack: async (trackId) => {
    console.log("Fetching subjects for track_id =", trackId);

    const [rows] = await db.query("SELECT * FROM subjects WHERE track_id = ?", [
      trackId,
    ]);
    return rows;
  },

  getSyllabusBySubject: async (subjectId) => {
    const [rows] = await db.query(
      "SELECT * FROM syllabus WHERE subject_id = ?",
      [subjectId]
    );
    return rows;
  },

  // === UPDATE ===
   updateTrack: async (id, name, description, duration, instructor, fees) => {
    await db.query(
      "UPDATE tracks SET name = ?, description = ?, duration = ?, instructor = ?, fees = ? WHERE id = ?",
      [name, description, duration, instructor, fees, id]
    );
    return { id, name, description, duration, instructor, fees };
  },

  updateSyllabus: async (id, title, content) => {
    await db.query(
      "UPDATE syllabus SET title = ?, content = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?",
      [title, content, id]
    );
    return { id, title, content };
  },

  updateSubject: async (id, trackId, name, description, totalLessons, completedLessons) => {
    const [info] = await db.query(
        "UPDATE subjects SET track_id = ?, name = ?, description = ?, total_lessons = ?, completed_lessons = ? WHERE id = ?",
        [trackId, name, description, totalLessons, completedLessons, id]
    );
    return { id, trackId, name, description, totalLessons, completedLessons, rowsAffected: info.affectedRows };
},

  // === DELETE ===
  deleteTrack: async (id) => {
    await db.query("DELETE FROM tracks WHERE id = ?", [id]);
    return { message: "Track deleted", id };
  },

  deleteSubject: async (id) => {
    await db.query("DELETE FROM subjects WHERE id = ?", [id]);
    return { message: "Subject deleted", id };
  },

  deleteSyllabus: async (id) => {
    await db.query("DELETE FROM syllabus WHERE id = ?", [id]);
    return { message: "Syllabus deleted", id };
  },
};

module.exports = CourseModel;
