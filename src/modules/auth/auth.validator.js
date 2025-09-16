const Joi = require('joi');

const registerSchema = Joi.object({
  name: Joi.string().min(3).max(50).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid('user', 'admin', 'employer').required(),
  mobile: Joi.string()
    .pattern(/^[0-9]{10}$/) // validates 10-digit phone number
    .required()
    .messages({
      'string.pattern.base': 'Phone number must be 10 digits',
    }),
  qualification: Joi.string().valid('10th', '12th', 'graduate', 'postgraduate', 'diploma').required(),
  preferred_district: Joi.string().max(100).required(),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

module.exports = { registerSchema, loginSchema };
