const Joi = require("joi");

// Lesson schema
const lessonSchema = Joi.object({
  subject_id: Joi.string().max(50).required().messages({
    "any.required": "subject_id is required",
    "string.base": "subject_id must be a string",
    "string.max": "subject_id must be at most 50 characters",
  }),
  title: Joi.string().required().messages({
    "any.required": "title is required",
    "string.base": "title must be a string",
  }),
  description: Joi.string().allow("").optional(),
  order_no: Joi.number().integer().optional(),
});

// Attachment schema
const attachmentSchema = Joi.object({
  type: Joi.string().valid("video", "pdf").required().messages({
    "any.required": "type is required",
    "any.only": "type must be either 'video' or 'pdf'",
  }),
  url: Joi.string().required().messages({
    "any.required": "url is required",
    "string.base": "url must be a string",
  }),
  title: Joi.string().allow("").optional(),
});

// Quiz schema
const quizSchema = Joi.object({
  question: Joi.string().required().messages({
    "any.required": "question is required",
  }),
  options: Joi.array().items(Joi.string()).min(2).required().messages({
    "any.required": "options are required",
    "array.min": "at least 2 options are required",
  }),
  correct_option: Joi.string().required().messages({
    "any.required": "correct_option is required",
  }),
});

// Middleware functions
const validateLesson = (req, res, next) => {
  const { error } = lessonSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });
  next();
};

const validateAttachment = (req, res, next) => {
  const { error } = attachmentSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });
  next();
};

const validateQuiz = (req, res, next) => {
  const { error } = quizSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });
  next();
};

module.exports = {
  validateLesson,
  validateAttachment,
  validateQuiz,
};
