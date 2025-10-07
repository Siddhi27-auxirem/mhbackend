const ExamTrackModel = require('./examt.model');

const ExamTrackController = {
  getAll: async (req, res) => {
    try {
      const tracks = await ExamTrackModel.getAll();

      // Always normalize subjects to an array
      const formatted = tracks.map(t => {
        let parsedSubjects = [];

        try {
          const temp = JSON.parse(t.subjects);
          parsedSubjects = Array.isArray(temp) ? temp : [temp];
        } catch {
          // if not JSON, wrap plain string in array
          if (typeof t.subjects === "string" && t.subjects.trim() !== "") {
            parsedSubjects = [t.subjects];
          }
        }

        return { ...t, subjects: parsedSubjects };
      });

      res.json(formatted);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  create: async (req, res) => {
    try {
      const newTrack = await ExamTrackModel.create(req.body);
      res.status(201).json({ message: "Exam track created", id: newTrack.insertId });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
};

module.exports = ExamTrackController;
