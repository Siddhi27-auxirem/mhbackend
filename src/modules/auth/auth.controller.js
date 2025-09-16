const AuthService = require('./auth.service');
const { registerSchema, loginSchema } = require('./auth.validator');
const UserModel = require('../users/user.model');

const AuthController = {
    /** Self registration for jobseekers or normal users */
    registerSelf: async (req, res) => {
        try {
            const { error } = registerSchema.validate(req.body);
            if (error) return res.status(400).json({ error: error.details[0].message });

            // Force role to jobseeker or user for self registration
            if (!['employer', 'user'].includes(req.body.role)) {
                return res.status(403).json({ error: 'You can only register as a employer or user' });
            }

            const newUser = await AuthService.register(req.body);
            res.status(201).json({ message: 'User registered successfully', userId: newUser.insertId });
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    },

    /** Admin registering other users (admin, employer, etc.) */
    registerByAdmin: async (req, res) => {
        try {
            const { error } = registerSchema.validate(req.body);
            if (error) return res.status(400).json({ error: error.details[0].message });

            // Admin can assign any role
            const newUser = await AuthService.register(req.body);
            res.status(201).json({ message: 'User created by admin successfully', userId: newUser.insertId });
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    },

   login: async (req, res) => {
    try {
        const { error } = loginSchema.validate(req.body);

        if (error) {
            console.log("Validation error:", error.details); // ✅ only when error exists
            return res.status(400).json({ error: error.details[0].message });
        }

        console.log("Incoming login request body:", req.body);

        const { user, token } = await AuthService.login(req.body.email, req.body.password);
        res.json({ message: 'Login successful', user, token });

    } catch (err) {
        console.error("Login error:", err);
        res.status(500).json({ error: err.message }); // 500 for server errors
    }
},

    /** Profile of logged-in user */
    getProfile: async (req, res) => {
        try {
            const user = await AuthService.getUserById(req.user.id);
            res.json({ user });
        } catch (err) {
            res.status(404).json({ error: err.message });
        }
    },
};

module.exports = AuthController;
