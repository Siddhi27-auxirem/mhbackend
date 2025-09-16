const db = require('../../../config/db');

const UserModel = {
    getAllUsers: async () => {
        const [rows] = await db.execute('SELECT id, name, email, role, password_hash, created_at FROM users, mobile, qualification, preferred_district');
        return rows;
    },

    getUserById: async (id) => {
        const [rows] = await db.execute('SELECT id, name, email, role,  password_hash, mobile, qualification, preferred_district created_at FROM users WHERE id = ?', [id]);
        return rows[0];
    },

    getUserByEmail: async (email) => {
        const [rows] = await db.execute(
            'SELECT id, name, email, role, password_hash, mobile, qualification, preferred_district created_at FROM users WHERE email = ?',
            [email]
        );
        return rows[0];
    },


    updateUser: async (id, data) => {
        const { name, email, role, mobile, qualification, preferred_district } = data;
        const [result] = await db.execute(
            'UPDATE users SET name = ?, email = ?, role = ?, mobile = ?, qualification = ?, preferred_district = ? WHERE id = ?',
            [name, email, role, mobile, qualification, preferred_district, id]
        );
        return result;
    },

    deleteUser: async (id) => {
        const [result] = await db.execute('DELETE FROM users WHERE id = ?', [id]);
        return result;
    },
};

module.exports = UserModel;
