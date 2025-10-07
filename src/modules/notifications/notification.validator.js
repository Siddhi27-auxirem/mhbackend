const Joi = require('joi');

// Define the Joi schema
const notificationSchema = Joi.object({
  user: Joi.object({
    id: Joi.number().integer().required().messages({
      'number.base': 'User ID must be an integer',
      'any.required': 'User ID is required'
    }),
    email: Joi.string().email().optional().messages({
      'string.email': 'Invalid email address'
    }),
    phone: Joi.string().pattern(/^\+?[1-9]\d{1,14}$/).optional().messages({
      'string.pattern.base': 'Invalid phone number'
    })
  }).required(),

  type: Joi.string().valid('email', 'sms', 'whatsapp').required().messages({
    'any.only': 'Type must be email, sms, or whatsapp',
    'any.required': 'Type is required'
  }),

  message: Joi.string().min(5).required().messages({
    'string.min': 'Message must be at least 5 characters',
    'any.required': 'Message is required'
  })
});

// Middleware for validation
const validateNotification = (req, res, next) => {
  const { error } = notificationSchema.validate(req.body, { abortEarly: false }); 
  if (error) {
    return res.status(400).json({
      errors: error.details.map(detail => detail.message) // Return all error messages
    });
  }
  next();
};

module.exports = validateNotification;
