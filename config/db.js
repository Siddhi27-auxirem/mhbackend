// src/config/db.js
const mysql = require('mysql2');
require('dotenv').config();

console.log("ENV DEBUG:", {
  DB_HOST: process.env.DB_HOST,
  DB_USER: process.env.DB_USER,
  DB_PASS: process.env.DB_PASS,
  DB_NAME: process.env.DB_NAME,
});

// Create a pool connection for better performance
const pool = mysql.createPool({
  host: process.env.DB_HOST,      // e.g., 'localhost'
  user: process.env.DB_USER,      // MySQL username
  password: process.env.DB_PASS,  // MySQL password
  database: process.env.DB_NAME,  // Database name
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Test connection
pool.getConnection((err, connection) => {
  if (err) {
    console.error('❌ MySQL Connection Failed: ', err.message);
  } else {
    console.log('✅ MySQL Connected Successfully');
    connection.release();
  }
});

module.exports = pool.promise(); // Use promise-based queries
