const UserModel = require('./user.model');

const UserService = {
    getAllUsers: async () => {
        return await UserModel.getAllUsers();
    },

    getUserById: async (id) => {
        const user = await UserModel.getUserById(id);
        if (!user) throw new Error('User not found');
        return user;
    },

    updateUser: async (id, data) => {
        const result = await UserModel.updateUser(id, data);
        if (result.affectedRows === 0) throw new Error('Update failed or user not found');
        return result;
    },

    deleteUser: async (id) => {
        const result = await UserModel.deleteUser(id);
        if (result.affectedRows === 0) throw new Error('Delete failed or user not found');
        return result;
    },
};

module.exports = UserService;
