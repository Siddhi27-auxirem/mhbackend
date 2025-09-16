const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const AuthModel = require('./auth.model');
const UserModel = require('../users/user.model');
const { JWT_SECRET, JWT_EXPIRES_IN } = process.env;

const AuthService = {
    /** Register user */
    register: async (userData) => {
        const { name, email, password, role, mobile, qualification, preferred_district } = userData;

        // Check if email already exists
        const existingUser = await AuthModel.getUserByEmail(email);
        if (existingUser) throw new Error('User already exists');

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const newUser = await AuthModel.createUser({
            name,
            email,
            password_hash: hashedPassword,  // ✅ match DB column
            role,
            mobile,
            qualification,
            preferred_district
        });

        return newUser;
    },

    /** Login */
    login: async (email, password) => {
        try {
            const user = await UserModel.getUserByEmail(email);
            if (!user) throw new Error("Invalid email or password");

            const isMatch = await bcrypt.compare(password, user.password_hash);
            if (!isMatch) throw new Error("Invalid email or password");

            const token = jwt.sign(
                { id: user.id, email: user.email, role: user.role },
                JWT_SECRET,                           // ✅ from .env
                { expiresIn: JWT_EXPIRES_IN || '1h' } // ✅ default 1h
            );

            // Avoid returning password hash
            const { password_hash, ...userSafe } = user;

            return { user: userSafe, token };
        } catch (err) {
            throw err;
        }
    },

    /** Get user by ID */
    getUserById: async (id) => {
        const user = await AuthModel.getUserById(id);
        if (!user) throw new Error('User not found');
        return user;
    },
};

module.exports = AuthService;
