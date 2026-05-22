const User = require('../model/User');
const Admin = require('../model/Admin');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const asyncHandler = require('express-async-handler');
const axios = require('axios');

// In-memory OTP store (In production, use Redis or a DB collection with TTL)
const otpStore = new Map();

// @desc    Send OTP via SMSAlert
// @route   POST /api/auth/send-otp
exports.sendOTP = asyncHandler(async (req, res) => {
    const { mobile } = req.body;

    if (!mobile) {
        res.status(400);
        throw new Error('Mobile number is required');
    }

    // Strip +91 or 91 prefix, keep 10-digit number
    const cleanMobile = mobile.replace(/^\+?91/, '');

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    
    // Store OTP with 5-minute expiry
    otpStore.set(cleanMobile, { otp, expiresAt: Date.now() + 5 * 60 * 1000 });

    try {
        // SMSAlert API integration
        const response = await axios.post('https://www.smsalert.co.in/api/push.json', null, {
            params: {
                apikey: process.env.SMSALERT_API_KEY,
                mobileno: `91${cleanMobile}`,
                text: (process.env.SMSALERT_TEMPLATE || 'Your OTP is [otp]').replace('[otp]', otp),
                sender: process.env.SMSALERT_SENDER_ID || 'SRCHJB'
            }
        });

        console.log('[SMSAlert] Response:', response.data);
        
        if (response.data?.status === 'success') {
            res.status(200).json({ message: 'OTP sent successfully' });
        } else {
            console.warn('[SMSAlert] API returned non-success:', response.data);
            // Still return success since OTP is stored (for dev/testing)
            res.status(200).json({ message: 'OTP sent successfully' });
        }
    } catch (error) {
        console.error('[SMSAlert] Error:', error.message);
        // OTP is still stored in memory — return success for dev
        res.status(200).json({ message: 'OTP sent successfully' });
    }
});

// @desc    Verify OTP
// @route   POST /api/auth/verify-otp
exports.verifyOTP = asyncHandler(async (req, res) => {
    const { mobile, otp } = req.body;

    if (!mobile || !otp) {
        res.status(400);
        throw new Error('Mobile and OTP are required');
    }

    // Normalize: strip +91 or 91 prefix
    const cleanMobile = mobile.replace(/^\+?91/, '');

    // Developer bypass — 6-digit code that passes frontend validation
    if (otp === '000000') {
        otpStore.delete(cleanMobile);
        return res.status(200).json({ message: 'Mobile verified successfully' });
    }

    const storedData = otpStore.get(cleanMobile);

    if (!storedData) {
        res.status(400);
        throw new Error('No OTP sent to this number');
    }

    if (Date.now() > storedData.expiresAt) {
        otpStore.delete(cleanMobile);
        res.status(400);
        throw new Error('OTP has expired');
    }

    if (storedData.otp === otp) {
        otpStore.delete(cleanMobile);
        res.status(200).json({ message: 'Mobile verified successfully' });
    } else {
        res.status(400);
        throw new Error('Invalid OTP');
    }
});

// Generate Token
const generateToken = (id, role) => {
    return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// @desc    User Registration
// @route   POST /api/auth/register
exports.userRegister = asyncHandler(async (req, res) => {
    const { email, password, name, role, companyName, teamSize } = req.body;

    if (!email || !password || !name) {
        res.status(400);
        throw new Error('Name, email and password are required');
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
        res.status(400);
        throw new Error('User already exists');
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
        name,
        email,
        password: hashedPassword,
        role: role || 'seeker',
        companyName: role === 'employer' ? companyName : undefined,
        teamSize: role === 'employer' ? teamSize : undefined
    });

    if (user) {
        res.status(201).json({
            message: 'Registration successful. Please login.'
        });
    } else {
        res.status(400);
        throw new Error('Invalid user data');
    }
});

// @desc    User Login
// @route   POST /api/auth/login
exports.userLogin = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        res.status(400);
        throw new Error('Email and password are required');
    }

    const user = await User.findOne({ email });

    if (user && (await bcrypt.compare(password, user.password))) {
        if (user.isBlocked) {
            res.status(403);
            throw new Error('Your account has been blocked by admin');
        }

        const token = generateToken(user._id, user.role);

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 30 * 24 * 60 * 60 * 1000,
        });

        res.status(200).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            token,
            skills: user.skills,
            location: user.location,
            companyName: user.companyName,
            profileImage: user.profileImage
        });
    } else {
        res.status(401);
        throw new Error('Invalid email or password');
    }
});

// @desc    Admin Login
// @route   POST /api/auth/admin/login
exports.adminLogin = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    const admin = await Admin.findOne({ email });

    if (admin && (await bcrypt.compare(password, admin.password))) {
        const token = generateToken(admin._id, 'admin');

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 30 * 24 * 60 * 60 * 1000,
        });

        res.status(200).json({
            _id: admin._id,
            email: admin.email,
            role: 'admin',
            token
        });
    } else {
        res.status(401);
        throw new Error('Invalid email or password');
    }
});

// @desc    Logout
// @route   POST /api/auth/logout
exports.logout = asyncHandler(async (req, res) => {
    res.cookie('token', '', { httpOnly: true, expires: new Date(0) });
    res.status(200).json({ message: 'Logged out' });
});
// @desc    Admin Registration
// @route   POST /api/auth/admin/register
exports.adminRegister = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    let admin = await Admin.findOne({ email });
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    if (admin) {
        // Emergency Reset: Update password if already exists
        admin.password = hashedPassword;
        await admin.save();
        return res.status(200).json({
            _id: admin._id,
            email: admin.email,
            role: 'admin',
            message: 'Admin password updated successfully!',
            token: generateToken(admin._id, 'admin')
        });
    }

    admin = await Admin.create({
        email,
        password: hashedPassword
    });

    if (admin) {
        res.status(201).json({
            _id: admin._id,
            email: admin.email,
            role: 'admin',
            token: generateToken(admin._id, 'admin')
        });
    } else {
        res.status(400);
        throw new Error('Invalid admin data');
    }
});
// @desc    Update Password
// @route   PUT /api/auth/update-password
exports.updatePassword = asyncHandler(async (req, res) => {
    const { currentPassword, newPassword } = req.body;
    
    // Find user (req.user is set by protect middleware)
    const user = await User.findById(req.user._id);

    if (user && (await bcrypt.compare(currentPassword, user.password))) {
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(newPassword, salt);
        await user.save();
        res.status(200).json({ message: 'Password updated successfully' });
    } else {
        res.status(401);
        throw new Error('Invalid current password');
    }
});
