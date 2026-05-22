const express = require('express');
const router = express.Router();
const asyncHandler = require('express-async-handler');
const User = require('../model/User');
const { protect } = require('../middleware/authMiddleware');

const upload = require('../middleware/uploadMiddleware');

// @desc    Get user profile
router.get('/profile', protect, asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id);
    if (user) {
        res.json(user);
    } else {
        res.status(404);
        throw new Error('User not found');
    }
}));

// @desc    Update user profile
router.put('/profile', protect, asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id);
    if (user) {
        user.name = req.body.name || user.name;
        user.skills = req.body.skills || user.skills;
        user.location = req.body.location || user.location;
        user.experience = req.body.experience || user.experience;
        user.profileImage = req.body.profileImage || user.profileImage;
        user.companyName = req.body.companyName || user.companyName;
        user.companyDescription = req.body.companyDescription || user.companyDescription;
        user.teamSize = req.body.teamSize || user.teamSize;
        user.showContactNumber = req.body.showContactNumber !== undefined ? req.body.showContactNumber : user.showContactNumber;
        
        const updatedUser = await user.save();
        res.json(updatedUser);
    } else {
        res.status(404);
        throw new Error('User not found');
    }
}));

// @desc    Upload profile image
router.post('/upload', protect, upload.single('image'), asyncHandler(async (req, res) => {
    console.log('Upload request received');
    console.log('File:', req.file);
    if (!req.file) {
        res.status(400);
        throw new Error('No file uploaded');
    }
    res.json({
        message: 'Image uploaded',
        url: `/uploads/${req.file.filename}`
    });
}));

module.exports = router;
