const express = require("express");
const router = express.Router();
const contentController = require("./content.controller");

// GET /api/content?lang=hi
router.get("/", contentController.getContent);

module.exports = router;
