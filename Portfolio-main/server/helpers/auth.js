const { expressjwt } = require('express-jwt');
const config = require('../../config/config');
const User = require('../models/user');

const requireSignin = expressjwt({
    secret: config.jwtSecret,
    algorithms: ['HS256'],
    requestProperty: 'auth'
});

const hasAuthorization = (req, res, next) => {
    const authorized =
        req.profile && req.auth &&
        req.profile._id == req.auth._id;

    if (!authorized) {
        return res.status(403).json({
            error: 'User is not authorized'
        });
    }

    next();
};

const isAdmin = async (req, res, next) => {
    try {
        const user = await User.findById(req.auth._id);

        if (!user || user.role !== 'admin') {
            return res.status(403).json({
                error: 'Admin access only'
            });
        }

        next();
    } catch (error) {
        next(error);
    }
};

module.exports = {
    requireSignin,
    hasAuthorization,
    isAdmin
};