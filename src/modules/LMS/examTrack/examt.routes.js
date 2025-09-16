const express = require("express");
const ExamTrackController = require("./examt.controller");

const router = express.Router();

router.get("/", ExamTrackController.getAll);
router.post("/add", ExamTrackController.create);

module.exports = router;
