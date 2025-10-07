const Joi = require('joi');

// === CREATE / UPDATE TRACK ===
const trackSchema = Joi.object({
  name: Joi.string().min(3).max(100).required(),
  description: Joi.string().allow('').optional(),
  duration: Joi.string().min(2).max(50).required(),       // e.g., "3 months"
  instructor: Joi.string().min(3).max(100).required(),   // instructor name
  fees: Joi.number().precision(2).min(0).required()      // course fees
});

// === CREATE / UPDATE SUBJECT ===
const subjectSchema = Joi.object({
    // id: Joi.string().max(50).required().optional(),
    trackId: Joi.number().integer().required(),
    name: Joi.string().min(3).max(255).required(),
    description: Joi.string().allow('').optional(),
    totalLessons: Joi.number().integer().required(),
    completedLessons: Joi.number().integer().required()
});

// === CREATE / UPDATE SYLLABUS ===
const syllabusSchema = Joi.object({
    subjectId: Joi.string().max(50).required(),
    title: Joi.string().min(3).max(255).required(),
    content: Joi.string().required()
});

// === VALIDATE FUNCTION ===
const validate = (schema, data) => {
    const { error, value } = schema.validate(data, { abortEarly: false });
    if (error) {
        const err = new Error(error.details.map(d => d.message).join(', '));
        err.status = 400;
        throw err;
    }
    return value;
};

module.exports = { trackSchema, subjectSchema, syllabusSchema, validate };
