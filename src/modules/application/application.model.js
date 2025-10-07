const db = require("../../../config/db");

const ApplicationModel = {
  // Create a new application
  async createApplication({ candidate_id, job_id, resume_url }) {
    const [result] = await db.execute(
      `INSERT INTO applications (candidate_id, job_id, resume_url, status, created_at)
       VALUES (?, ?, ?, 'pending', NOW())`,
      [candidate_id, job_id, resume_url || null]
    );
    return { insertId: result.insertId };
  },

  // Check if user already applied for a job
  async hasApplied(candidate_id, job_id) {
    const [rows] = await db.execute(
      `SELECT * FROM applications WHERE candidate_id = ? AND job_id = ?`,
      [candidate_id, job_id]
    );
    return rows[0] || null;
  },

  // Get all applications of a specific candidate with job details
  async getApplicationsByCandidate(candidate_id) {
    const [rows] = await db.execute(
      `SELECT 
         a.id AS application_id,
         a.job_id,
         a.candidate_id,
         a.status AS application_status,
         a.resume_url,
         a.created_at AS application_created_at,
         a.updated_at AS application_updated_at,
         j.title AS job_title,
         j.category AS job_category,
         j.district AS job_district,
         u.name AS candidate_name,
         u.email AS candidate_email
       FROM applications a
       JOIN jobs j ON j.id = a.job_id
       JOIN users u ON u.id = a.candidate_id
       WHERE a.candidate_id = ?
       ORDER BY a.created_at DESC`,
      [candidate_id]
    );
    return rows;
  },

  // Get all applications for a specific job with candidate details
  async getApplicationsForJob(job_id) {
    const [rows] = await db.execute(
      `SELECT 
         a.id AS application_id,
         a.job_id,
         a.candidate_id,
         a.status AS application_status,
         a.resume_url,
         a.created_at AS application_created_at,
         a.updated_at AS application_updated_at,
         u.name AS candidate_name,
         u.email AS candidate_email
       FROM applications a
       JOIN users u ON u.id = a.candidate_id
       WHERE a.job_id = ?
       ORDER BY a.created_at DESC`,
      [job_id]
    );
    return rows;
  },

  // Update application status (accept, reject, withdrawn)
  async updateStatus(application_id, status) {
    // Update the status
    await db.execute(
      `UPDATE applications SET status = ?, updated_at = NOW() WHERE id = ?`,
      [status, application_id]
    );

    // Return the updated application
    const [rows] = await db.execute(
      `SELECT * FROM applications WHERE id = ?`,
      [application_id]
    );

    return rows[0] || null;
  },

  // Withdraw application
  async withdrawApplication(application_id, candidate_id) {
    await db.execute(
      `UPDATE applications SET status = 'withdrawn', updated_at = NOW() 
       WHERE id = ? AND candidate_id = ?`,
      [application_id, candidate_id]
    );
  },

  // Fetch all applications with candidate and job details
  async getAllApplications() {
    const [rows] = await db.execute(
      `SELECT 
         a.id AS application_id,
         a.job_id,
         a.candidate_id,
         a.status AS application_status,
         a.resume_url,
         a.created_at AS application_created_at,
         a.updated_at AS application_updated_at,
         u.name AS candidate_name,
         u.email AS candidate_email,
         j.title AS job_title,
         j.category AS job_category,
         j.district AS job_district
       FROM applications a
       JOIN users u ON u.id = a.candidate_id
       JOIN jobs j ON j.id = a.job_id
       ORDER BY a.created_at DESC`
    );
    return rows;
  }
};

module.exports = ApplicationModel;
