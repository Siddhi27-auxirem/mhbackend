// src/middleware/role.middleware.js
const roleCheck = (allowedRoles) => {
    return (req, res, next) => {
        const userRole = req.user.role; // set by verifyToken middleware
        if (!allowedRoles.includes(userRole)) {
            return res.status(403).json({ error: 'Access denied: insufficient permissions' });
        }
        next();
    };
};

module.exports = { roleCheck };
