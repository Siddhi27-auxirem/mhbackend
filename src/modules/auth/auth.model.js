const db = require('../../../config/db'); // your MySQL2 connection

const AuthModel = {
    createUser: async (user) => {
        const { name, email, password_hash, role, mobile, qualification, preferred_district } = user;
        const [result] = await db.execute(
            `INSERT INTO users (name, email, password_hash, role, mobile, qualification, preferred_district) VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [name, email, password_hash, role, mobile, qualification, preferred_district]
        );
        return result;
    },

    getUserByEmail: async (email) => {
        const [rows] = await db.execute(
            `SELECT * FROM users WHERE email = ?`,
            [email]
        );
        return rows[0];
    },

    getUserById: async (id) => {
        const [rows] = await db.execute(
            `SELECT * FROM users WHERE id = ?`,
            [id]
        );
        return rows[0];
    },
};

module.exports = AuthModel;
