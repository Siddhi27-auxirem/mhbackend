const contentService = require("./content.service");

async function getContent(req, res) {
  try {
    const lang = req.query.lang || "en"; // en | hi | mr
    const content = await contentService.getContent(lang);
    res.json(content);
  } catch (err) {
    console.error("Error fetching content:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
}

module.exports = { getContent };
