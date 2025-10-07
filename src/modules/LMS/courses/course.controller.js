const CourseService = require("./course.service");
const {
  trackSchema,
  subjectSchema,
  syllabusSchema,
  validate,
} = require("./course.validator");

const CourseController = {
  // === CREATE ===
  createTrack: async (req, res) => {
    try {
      const data = validate(trackSchema, req.body);
      const result = await CourseService.createTrack(
        data.name,
        data.description,
        data.duration, // new
        data.instructor, // new
        data.fees // new
      );
      res
        .status(201)
        .json({ message: "Track created successfully", ...result });
    } catch (err) {
      res.status(err.status || 500).json({ error: err.message });
    }
  },
  createSubject: async (req, res) => {
    try {
      const data = validate(subjectSchema, req.body);
      const result = await CourseService.createSubject(
        data.trackId,
        data.name,
        data.description,
        data.totalLessons,
        data.completedLessons
      );
      res
        .status(201)
        .json({ message: "Subject created successfully", ...result });
    } catch (err) {
      res.status(err.status || 500).json({ error: err.message });
    }
  },

  createSyllabus: async (req, res) => {
    try {
      const data = validate(syllabusSchema, req.body);
      const result = await CourseService.createSyllabus(
        data.subjectId,
        data.title,
        data.content
      );
      res
        .status(201)
        .json({ message: "Syllabus created successfully", ...result });
    } catch (err) {
      res.status(err.status || 500).json({ error: err.message });
    }
  },

  // === READ ===
  getTracks: async (req, res) => {
    try {
      const result = await CourseService.getTracks();
      res.json(result);
    } catch (err) {
      res.status(err.status || 500).json({ error: err.message });
    }
  },

  getSubjectsByTrack: async (req, res) => {
    try {
      const result = await CourseService.getSubjectsByTrack(req.params.trackId);
      res.json(result);
    } catch (err) {
      res.status(err.status || 500).json({ error: err.message });
    }
  },

  getSyllabusBySubject: async (req, res) => {
    try {
      const result = await CourseService.getSyllabusBySubject(
        req.params.subjectId
      );
      res.json(result);
    } catch (err) {
      res.status(err.status || 500).json({ error: err.message });
    }
  },

  // === UPDATE ===
 updateTrack: async (req, res) => {
  try {
    const data = validate(trackSchema, req.body);
    const result = await CourseService.updateTrack(
      req.params.id,
      data.name,
      data.description,
      data.duration,      // new
      data.instructor,    // new
      data.fees           // new
    );
    res.json({ message: "Track updated successfully", ...result });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
},

  updateSubject: async (req, res) => {
    try {
      const data = validate(subjectSchema, req.body);
      const subjectId = req.params.id; // string ID from URL
      const result = await CourseService.updateSubject(
        subjectId,
        data.trackId,
        data.name,
        data.description,
        data.totalLessons,
        data.completedLessons
      );
      if (result.rowsAffected === 0) {
        return res.status(404).json({ error: "Subject not found" });
      }
      res.json({ message: "Subject updated successfully", ...result });
    } catch (err) {
      res.status(err.status || 500).json({ error: err.message });
    }
  },

  updateSyllabus: async (req, res) => {
    try {
      const data = validate(syllabusSchema, req.body);
      const result = await CourseService.updateSyllabus(
        req.params.id,
        data.title,
        data.content
      );
      res.json({ message: "Syllabus updated successfully", ...result });
    } catch (err) {
      res.status(err.status || 500).json({ error: err.message });
    }
  },

  // === DELETE ===
  deleteTrack: async (req, res) => {
    try {
      const result = await CourseService.deleteTrack(req.params.id);
      res.json({ message: "Track deleted successfully", ...result });
    } catch (err) {
      res.status(err.status || 500).json({ error: err.message });
    }
  },

  deleteSubject: async (req, res) => {
    try {
      const result = await CourseService.deleteSubject(req.params.id);
      res.json({ message: "Subject deleted successfully", ...result });
    } catch (err) {
      res.status(err.status || 500).json({ error: err.message });
    }
  },

  deleteSyllabus: async (req, res) => {
    try {
      const result = await CourseService.deleteSyllabus(req.params.id);
      res.json({ message: "Syllabus deleted successfully", ...result });
    } catch (err) {
      res.status(err.status || 500).json({ error: err.message });
    }
  },
};

module.exports = CourseController;
