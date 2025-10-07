const Joi = require('joi');

// Validate applying for a job
const applySchema = Joi.object({
  resume_url: Joi.string().uri().optional(), // renamed to match your model field
  // cover_letter: Joi.string().max(2000).optional(), // uncomment if needed
});

// Validate updating application status
const updateStatusSchema = Joi.object({
  status: Joi.string().valid('pending', 'accepted', 'rejected').required(),
});

// Optional: validate Job ID param when searching/filtering (for frontend search)
const jobIdParamSchema = Joi.object({
  jobId: Joi.number().integer().positive().required(),
});

module.exports = {
  applySchema,
  updateStatusSchema,
  jobIdParamSchema,
};
