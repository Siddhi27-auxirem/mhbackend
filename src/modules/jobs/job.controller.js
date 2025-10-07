const JobService = require("./job.service");
const {
  createJobSchema,
  updateJobSchema,
  subscribeSchema,
} = require("./job.validator");
const Joi = require("joi");

const validate = (schema, data) => {
  const { error, value } = schema.validate(data);
  if (error) {
    const err = new Error(error.details.map((d) => d.message).join(", "));
    err.status = 400;
    throw err;
  }
  return value;
};

const JobController = {
  async list(req, res, next) {
    try {
      const filters = {
        q: req.query.q,
        qualification: req.query.qualification,
        district: req.query.district,
        category: req.query.category,
        status: req.query.status,
        page: req.query.page || 1,
        limit: req.query.limit || 20,
      };
      const rows = await JobService.listJobs(filters);
      res.json({ data: rows });
    } catch (err) {
      next(err);
    }
  },

  async getById(req, res, next) {
    try {
      const jobId = Number(req.params.id);
      const lang = req.query.lang || null;
      const job = await JobService.getJobById(jobId, lang);
      if (!job) return res.status(404).json({ message: "Not found" });
      res.json(job);
    } catch (err) {
      next(err);
    }
  },

  async create(req, res, next) {
    try {
      const data = validate(createJobSchema, req.body);
      const id = await JobService.createJob(data, req.user);
      res.status(201).json({ id });
    } catch (err) {
      next(err);
    }
  },

  async update(req, res, next) {
    try {
      const jobId = Number(req.params.id);
      const data = validate(updateJobSchema, req.body);
      await JobService.updateJob(jobId, data);
      res.json({ ok: true });
    } catch (err) {
      next(err);
    }
  },

  async remove(req, res, next) {
    try {
      const id = Number(req.params.id);
      await JobService.deleteJob(id);
      res.json({ ok: true });
    } catch (err) {
      next(err);
    }
  },

  async saveJob(req, res, next) {
    try {
      const jobId = Number(req.params.id);
      await JobService.saveJob(req.user.id, jobId);
      res.json({ ok: true, message: "Job saved successfully" });
    } catch (err) {
      next(err);
    }
  },

  async unsaveJob(req, res, next) {
    try {
      const jobId = Number(req.params.id);
      await JobService.unsaveJob(req.user.id, jobId);
      res.json({ ok: true, message: "Job unsaved successfully" });
    } catch (err) {
      next(err);
    }
  },

  async getSavedJobs(req, res, next) {
    try {
      const page = Number(req.query.page || 1);
      const limit = Number(req.query.limit || 20);
      const rows = await JobService.getSavedJobs(req.user.id, page, limit);
      res.json({ data: rows });
    } catch (err) {
      next(err);
    }
  },

  async subscribe(req, res, next) {
    try {
      const data = validate(subscribeSchema, req.body);
      const id = await JobService.subscribeToAlerts({
        ...data,
        user_id: req.user.id,
      });
      res.status(201).json({ subscriptionId: id });
    } catch (err) {
      next(err);
    }
  },

  async approve(req, res, next) {
    try {
      const id = Number(req.params.id);
      await JobService.approveJob(id);
      res.json({ ok: true });
    } catch (err) {
      next(err);
    }
  },

  async reject(req, res, next) {
    try {
      const id = Number(req.params.id);
      const { reason } = req.body;
      await JobService.rejectJob(id, reason);
      res.json({ ok: true });
    } catch (err) {
      next(err);
    }
  },
};

module.exports = JobController;
