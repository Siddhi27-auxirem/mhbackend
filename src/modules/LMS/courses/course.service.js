const CourseModel = require("./course.model");

const CourseService = {
  // === CREATE ===
   createTrack: (name, description, duration, instructor, fees) =>
    CourseModel.createTrack(name, description, duration, instructor, fees),

  createSubject: (trackId, name, description, totalLessons, completedLessons) =>
    CourseModel.createSubject(trackId, name, description, totalLessons, completedLessons),

  createSyllabus: (subjectId, title, content) =>
    CourseModel.createSyllabus(subjectId, title, content),

  // === READ ===
  getTracks: () => CourseModel.getTracks(),
  getSubjectsByTrack: (tid) => CourseModel.getSubjectsByTrack(tid),
  getSyllabusBySubject: (sid) => CourseModel.getSyllabusBySubject(sid),

  // === UPDATE ===
  updateTrack: (id, name, description, duration, instructor, fees) =>
    CourseModel.updateTrack(id, name, description, duration, instructor, fees),
  updateSubject: (id, trackId, name, description, totalLessons, completedLessons) =>
    CourseModel.updateSubject(id, trackId, name, description, totalLessons, completedLessons),

  updateSyllabus: (id, title, content) =>
    CourseModel.updateSyllabus(id, title, content),

  // === DELETE ===
  deleteTrack: (id) => CourseModel.deleteTrack(id),
  deleteSubject: (id) => CourseModel.deleteSubject(id),
  deleteSyllabus: (id) => CourseModel.deleteSyllabus(id),
};

module.exports = CourseService;
