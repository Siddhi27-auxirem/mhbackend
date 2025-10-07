const ApplicationService = require("./application.service");
const JobModel = require("../jobs/job.model");

const ApplicationController = {
  async applyForJob(req, res, next) {
    try {
      const jobId = Number(req.params.jobId);
      const result = await ApplicationService.applyForJob(
        req.user.id,
        jobId,
        req.body
      );
      res.status(201).json({
        message: "Application submitted successfully",
        id: result.insertId,
      });
    } catch (err) {
      next(err);
    }
  },

  async getMyApplications(req, res, next) {
    try {
      const applications = await ApplicationService.getMyApplications(
        req.user.id
      );
      res.json({ data: applications });
    } catch (err) {
      next(err);
    }
  },

  async getApplicationsForJob(req, res, next) {
    try {
      const jobId = Number(req.params.jobId);
      const applications = await ApplicationService.getApplicationsForJob(
        jobId
      );
      res.json({ data: applications });
    } catch (err) {
      next(err);
    }
  },

  async updateApplicationStatus(req, res, next) {
    try {
      const applicationId = Number(req.params.applicationId);
      const { status } = req.body;

      // Update DB and return the updated row
      const updatedApplication =
        await ApplicationService.updateApplicationStatus(applicationId, status);

      if (!updatedApplication) {
        return res.status(404).json({ message: "Application not found" });
      }

      res.status(200).json({
        message: "Application status updated successfully",
        application: updatedApplication, // <-- return updated row
      });
    } catch (err) {
      next(err);
    }
  },

  async withdrawApplication(req, res, next) {
    try {
      const applicationId = Number(req.params.applicationId);
      await ApplicationService.withdrawApplication(applicationId, req.user.id);
      res.json({ message: "Application withdrawn successfully" });
    } catch (err) {
      next(err);
    }
  },

  async getAllApplications(req, res, next) {
    try {
      const applications = await ApplicationService.getAllApplications();
      res.status(200).json({ data: applications });
    } catch (err) {
      next(err);
    }
  },
};

module.exports = ApplicationController;
