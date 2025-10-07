const JobModel = require("./job.model");
// const notificationService = require("../notification/notification.service");
// const contentModule = require("../content/content.service"); // translation API

const JobService = {
  async createJob(data, user) {
    data.created_by = user.id;
    const { insertId } = await JobModel.createJob(data);

    // Optional: create translation
    // await contentModule.createTranslation(
    //   "job",
    //   insertId,
    //   data.title,
    //   data.description
    // );

    return insertId;
  },

  async updateJob(id, updates) {
    await JobModel.updateJob(id, updates);

    // Update translation if title/description changed
    // if (updates.title || updates.description) {
    //   await contentModule.updateTranslation(
    //     "job",
    //     id,
    //     updates.title,
    //     updates.description
    //   );
    // }

    return true;
  },

  async getJobById(id, lang) {
    let job = await JobModel.getJobById(id);
    if (!job) return null;

    if (lang) {
      const translation = await contentModule.getTranslation("job", id, lang);
      if (translation) {
        job.title = translation.title;
        job.description = translation.description;
      }
    }

    return job;
  },

  async listJobs(filters) {
    return JobModel.listJobs(filters);
  },

  async deleteJob(id) {
    return JobModel.deleteJob(id);
  },

  async saveJob(userId, jobId) {
    return JobModel.saveJob(userId, jobId);
  },

  async unsaveJob(userId, jobId) {
    return JobModel.unsaveJob(userId, jobId);
  },

  async getSavedJobs(userId, page, limit) {
    return JobModel.getSavedJobs(userId, page, limit);
  },

  async subscribeToAlerts(data) {
    return JobModel.createSubscription(data);
  },

  async approveJob(jobId) {
    await JobModel.updateJob(jobId, { status: "approved" });
    const job = await JobModel.getJobById(jobId);
    if (!job) throw new Error("Job not found");

    const subscriptions = await JobModel.findSubscriptionsMatchingJob(job);
    for (const s of subscriptions) {
      await notificationService.sendEmail({
        to: process.env.ADMIN_EMAIL, // placeholder
        subject: `New job matching your alert: ${job.title}`,
        text: `A new job "${job.title}" was posted in ${
          job.district || "N/A"
        }.`,
      });
    }

    return true;
  },

  async rejectJob(jobId, reason) {
    await JobModel.updateJob(jobId, { status: "rejected" });
    // TODO: notify creator if needed
    return true;
  },
};

module.exports = JobService;
