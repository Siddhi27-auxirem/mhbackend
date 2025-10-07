const ApplicationModel = require("./application.model");
const JobModel = require("../jobs/job.model");

const ApplicationService = {
  async applyForJob(user_id, job_id, data) {
    // Check if job exists
    const job = await JobModel.getJobById(job_id);
    if (!job) throw new Error("Job not found");

    // Prevent duplicate applications
    const existing = await ApplicationModel.hasApplied(user_id, job_id);
    if (existing) throw new Error("You have already applied for this job");

    return ApplicationModel.createApplication({
      candidate_id: user_id, // map user_id -> candidate_id
      job_id,
      resume_url: data.resume_url || null, // map body field correctly
    });
  },

  async getMyApplications(user_id) {
    return ApplicationModel.getApplicationsByCandidate(user_id);
  },

  async getApplicationsForJob(job_id) {
    return ApplicationModel.getApplicationsForJob(job_id);
  },

  async updateApplicationStatus(application_id, status) {
    // Use the model function to update the status
    const updatedApplication = await ApplicationModel.updateStatus(application_id, status);
    if (!updatedApplication) {
      throw new Error("Application not found");
    }
    return updatedApplication;
  },

  async withdrawApplication(application_id, user_id) {
    return ApplicationModel.withdrawApplication(application_id, user_id);
  },

  async getAllApplications() {
    return ApplicationModel.getAllApplications();
  },
};

module.exports = ApplicationService;
