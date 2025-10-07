const Joi = require('joi');

const createJobSchema = Joi.object({
  employer_id: Joi.number().optional().allow(null),
  title: Joi.string().max(255).required(),
  description: Joi.string().optional().allow(''),
  qualification: Joi.string().max(128).optional().allow(''),
  district: Joi.string().max(128).required(), // make required since location removed
  category: Joi.string().max(128).optional().allow(''),
  salary_range: Joi.string().max(64).optional().allow(''),
  class: Joi.string().max(64).optional().allow(''),
  is_featured: Joi.boolean().optional(),
  post_date: Joi.date().optional(),
  lastdate: Joi.date().optional(),
  department: Joi.string().max(128).optional().allow(''),
  ageLimit: Joi.string().max(50).optional().allow(''),
  vacancies: Joi.number().integer().optional(),
  applicationLink: Joi.string().uri().allow('').optional(),
  status: Joi.string().valid('draft', 'pending', 'approved', 'rejected', 'archived').optional(),
});

// const updateJobSchema = Joi.object({
//   title: Joi.string().max(255).optional(),
//   description: Joi.string().optional().allow(''),
//   qualification: Joi.string().max(128).optional().allow(''),
//   district: Joi.string().max(128).optional().allow(''),
//   category: Joi.string().max(128).optional().allow(''),
//   salary_range: Joi.string().max(64).optional().allow(''),
//   class: Joi.string().max(64).optional().allow(''),
//   is_featured: Joi.boolean().optional(),
//   post_date: Joi.date().optional(),
//   lastDate: Joi.date().optional(),
//   department: Joi.string().max(128).optional().allow(''),
//   ageLimit: Joi.string().max(50).optional().allow(''),
//   vacancies: Joi.number().integer().optional(),
//   applicationLink: Joi.string().uri().optional(),
//   status: Joi.string().valid('draft', 'pending', 'approved', 'rejected', 'archived').optional(),
// });
const updateJobSchema = Joi.object({
  title: Joi.string().max(255).optional(),
  description: Joi.string().optional().allow(''),
  qualification: Joi.string().max(128).optional().allow(''),
  district: Joi.string().max(128).optional().allow(''),
  category: Joi.string().max(128).optional().allow(''),
  salary_range: Joi.string().max(64).optional().allow(''),
  class: Joi.string().max(64).optional().allow(''),
  is_featured: Joi.boolean().optional(),
  post_date: Joi.date().optional(),
  lastdate: Joi.date().allow(null, '').optional().raw(), // match frontend field name
  department: Joi.string().max(128).optional().allow(''),
  ageLimit: Joi.string().max(50).optional().allow(''),
  vacancies: Joi.number().integer().optional(),
  applicationLink: Joi.string().uri().allow('').optional(), // allow empty string
  status: Joi.string().valid('draft', 'pending', 'approved', 'rejected', 'archived').optional(),
}).options({ allowUnknown: true }); // allow extra fields without error

const subscribeSchema = Joi.object({
  qualification: Joi.string().max(128).optional().allow(null, ''),
  district: Joi.string().max(128).optional().allow(null, ''),
  category: Joi.string().max(128).optional().allow(null, ''),
});

const validate = (schema, data) => {
  const { error, value } = schema.validate(data);
  if (error) {
    const err = new Error(error.details.map(d => d.message).join(', '));
    err.status = 400;
    throw err;
  }
  return value;
};
module.exports = { createJobSchema, updateJobSchema, subscribeSchema, validate };
