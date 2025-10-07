const db = require("../../../config/db");

const JobModel = {
  getAllJobs: async () => {
    const [rows] = await db.execute(
      `SELECT * FROM jobs ORDER BY created_at DESC`
    );
    return rows;
  },

  getJobById: async (id) => {
    const [rows] = await db.execute(`SELECT * FROM jobs WHERE id = ?`, [id]);
    return rows[0] || null;
  },

  createJob: async (job) => {
    const {
      employer_id,
      category,
      title,
      description,
      salary_range,
      is_featured = false,
      post_date = new Date(),
      lastDate,
      department,
      class: jobClass,
      qualification,
      ageLimit,
      district,
      vacancies,
      applicationLink,
    } = job;

    const [result] = await db.execute(
      `INSERT INTO jobs 
      (employer_id, category, title, description, salary_range, is_featured,
       post_date, last_date, department, class, qualification, ageLimit, district, 
       vacancies, applicationLink)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        employer_id ?? null,
        category ?? null,
        title ?? null,
        description ?? "",
        salary_range ?? null,
        is_featured ?? false,
        post_date ?? new Date(),
        lastDate ?? null,
        department ?? null,
        jobClass ?? null,
        qualification ?? null,
        ageLimit ?? null,
        district ?? null,
        vacancies ?? null,
        applicationLink ?? null,
      ]
    );

    return { insertId: result.insertId };
  },

  // updateJob: async (id, updates) => {
  //   const fields = [];
  //   const values = [];

  //   for (const [key, value] of Object.entries(updates)) {
  //     fields.push(`${key} = ?`);
  //     values.push(value);
  //   }

  //   if (!fields.length) return;

  //   values.push(id);
  //   const sql = `UPDATE jobs SET ${fields.join(", ")} WHERE id = ?`;
  //   await db.execute(sql, values);
  // },
  updateJob: async (id, updates) => {
    const fields = [];
    const values = [];

    // Map frontend keys to actual DB column names
    const columnMap = {
      lastDate: "last_date",
      // applicationLink: "application_link",
      // ageLimit: "age_limit",
      post_date: "post_date", // if DB uses underscores
      // add other mappings if needed
    };

    for (const [key, value] of Object.entries(updates)) {
      const column = columnMap[key] || key;

      // Skip fields that don't exist in DB
      if (column === "lastdate") continue;

      fields.push(`${column} = ?`);
      values.push(value !== undefined ? value : null);
    }

    if (!fields.length) return;

    values.push(id);
    const sql = `UPDATE jobs SET ${fields.join(", ")} WHERE id = ?`;
    await db.execute(sql, values);
  },

  deleteJob: async (id) => {
    await db.execute(`DELETE FROM jobs WHERE id = ?`, [id]);
  },

  listJobs: async ({
    q,
    qualification,
    district,
    category,
    status,
    page = 1,
    limit = 20,
  }) => {
    const where = [];
    const params = [];

    if (status) {
      where.push("status = ?");
      params.push(status);
    }
    if (qualification) {
      where.push("qualification = ?");
      params.push(qualification);
    }
    if (district) {
      where.push("district = ?");
      params.push(district);
    }
    if (category) {
      where.push("category = ?");
      params.push(category);
    }
    if (q) {
      where.push("(title LIKE ? OR description LIKE ?)");
      params.push(`%${q}%`, `%${q}%`);
    }

    let sql = "SELECT * FROM jobs";
    if (where.length) sql += " WHERE " + where.join(" AND ");

    const offset = (Number(page) - 1) * Number(limit);
    sql += ` ORDER BY created_at DESC LIMIT ${Number(limit)} OFFSET ${offset}`;

    console.log("SQL:", sql);
    console.log("Params:", params);

    const [rows] = await db.execute(sql, params);
    return rows;
  },

  saveJob: async (userId, jobId) => {
    await db.execute(
      `INSERT IGNORE INTO saved_jobs (user_id, job_id) VALUES (?, ?)`,
      [userId, jobId]
    );
  },

  unsaveJob: async (userId, jobId) => {
    await db.execute(
      `DELETE FROM saved_jobs WHERE user_id = ? AND job_id = ?`,
      [userId, jobId]
    );
  },

  getSavedJobs: async (userId, page = 1, limit = 20) => {
    const offset = (page - 1) * limit;
    const [rows] = await db.execute(
      `SELECT j.* FROM saved_jobs s 
       JOIN jobs j ON j.id = s.job_id 
       WHERE s.user_id = ? 
       ORDER BY s.created_at DESC 
       LIMIT ${Number(limit)} OFFSET ${Number(offset)}`,
      [userId]
    );
    return rows;
  },

  createSubscription: async ({
    user_id,
    qualification,
    district,
    category,
  }) => {
    const [res] = await db.execute(
      `INSERT INTO job_subscriptions (user_id, qualification, district, category) VALUES (?, ?, ?, ?)`,
      [user_id, qualification || null, district || null, category || null]
    );
    return res.insertId;
  },

  findSubscriptionsMatchingJob: async (job) => {
    const sql = `SELECT * FROM job_subscriptions
                 WHERE (qualification IS NULL OR qualification = ?)
                   AND (district IS NULL OR district = ?)
                   AND (category IS NULL OR category = ?)`;
    const [rows] = await db.execute(sql, [
      job.qualification || null,
      job.district || null,
      job.category || null,
    ]);
    return rows;
  },
};

module.exports = JobModel;
