const translate = require('@vitalets/google-translate-api');

// Translate helper
async function translateText(text, targetLang) {
  if (!text) return text;
  if (targetLang === "en") return text;

  try {
    const res = await translate(text, { to: targetLang });
    return res.text;
  } catch (err) {
    console.error("Translation error:", err);
    return text; // fallback
  }
}

// Get content
async function getContent(lang) {
  const content = {
    title: "Welcome to Our Platform",
    description: "This platform helps you learn faster."
  };

  if (lang !== "en") {
    content.title = await translateText(content.title, lang);
    content.description = await translateText(content.description, lang);
  }

  return content;
}

module.exports = { getContent };
