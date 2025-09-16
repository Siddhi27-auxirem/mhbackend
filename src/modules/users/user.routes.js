// const express = require('express');
// const router = express.Router();
// const userController = require('./user.controller');

// router.get('/users', userController.getAllUsers);
// router.get('/user/:id',userController.getUserById);
// router.post('/createUSer', userController.createUser);
// router.put('/updateUser/:id', userController.updateUser);
// router.delete('/user/:id', userController.deleteUser);


const express = require('express');
const router = express.Router();
const UserController = require('./user.controller');
const { verifyToken } = require('../../../middlewares/auth.middleware');
const { roleCheck } = require('../../../middlewares/permission.middleware');

// Admin-only routes
router.get('/all', verifyToken, roleCheck(['admin']), UserController.getAllUsers);
router.get('/:id', verifyToken, roleCheck(['admin']), UserController.getUserById);
router.put('/edit/:id', verifyToken, roleCheck(['admin']), UserController.updateUser);
router.delete('/:id', verifyToken, roleCheck(['admin']), UserController.deleteUser);

// Jobseeker routes (only access own profile)
router.get('/profile/me', verifyToken, roleCheck(['jobseeker', 'user']), async (req, res) => {
    try {
        const user = await UserController.getUserById({ params: { id: req.user.id } }, res);
        // getUserById expects (req, res), we adapted it here
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

module.exports = router;

