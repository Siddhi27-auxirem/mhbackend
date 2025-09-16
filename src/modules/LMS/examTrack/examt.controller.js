const ExamTrackModel = require('./examt.model');

const ExamTrackController = {
  getAll: async (req, res) => {
    try {
      const tracks = await ExamTrackModel.getAll();

      // Convert JSON subjects back to array
      const formatted = tracks.map(t => ({
        ...t,
        subjects: JSON.parse(t.subjects || "[]")
      }));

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
