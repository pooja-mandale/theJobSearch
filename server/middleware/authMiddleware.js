const jwt = require('jsonwebtoken');
const asyncHandler = require('express-async-handler');
const User = require('../model/User');
const Admin = require('../model/Admin');

const protect = asyncHandler(async (req, res, next) => {
    let token = req.cookies.token;

    if (!token && req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    }

    if (token) {
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            
            if (decoded.role === 'admin') {
                req.user = await Admin.findById(decoded.id).select('-password');
                req.user.role = 'admin';
            } else {
                req.user = await User.findById(decoded.id);
            }
            
            if (!req.user) {
                res.status(401);
                throw new Error('Not authorized, user not found');
            }
            
            next();
        } catch (error) {
            console.error(error);
            res.status(401);
            throw new Error('Not authorized, token failed');
        }
    } else {
        res.status(401);
        throw new Error('Not authorized, no token');
    }
});

const adminOnly = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        next();
    } else {
        res.status(403);
        throw new Error('Not authorized as an admin');
    }
};

const employerOnly = (req, res, next) => {
    if (req.user && req.user.role === 'employer') {
        next();
    } else {
        res.status(403);
        throw new Error('Not authorized as an employer');
    }
};

module.exports = { protect, adminOnly, employerOnly };
