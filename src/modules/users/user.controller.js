const UserService = require('./user.service');

const UserController = {
    getAllUsers: async (req, res) => {
        try {
            const users = await UserService.getAllUsers();
            res.json({ users });
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    },

    getUserById: async (req, res) => {
        try {
            const user = await UserService.getUserById(req.params.id);
            res.json({ user });
        } catch (err) {
            res.status(404).json({ error: err.message });
        }
    },

    updateUser: async (req, res) => {
    try {
        const userId = req.params.id;

        // Only admin can update anyone
        // Jobseeker can update only their own profile
        if (req.user.role !== 'admin' && req.user.id != userId) {
            return res.status(403).json({ error: 'You can only update your own profile' });
        }

        const result = await UserService.updateUser(userId, req.body);
        res.json({ message: 'User updated successfully', result });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
},


    deleteUser: async (req, res) => {
        try {
            await UserService.deleteUser(req.params.id);
            res.json({ message: 'User deleted successfully' });
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    },
};

module.exports = UserController;
