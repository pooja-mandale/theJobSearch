const express = require('express');
const router = express.Router();
const { 
    userLogin, userRegister, adminLogin, adminRegister, 
    logout, updatePassword, sendOTP, verifyOTP 
} = require('../controller/authController');
const { protect } = require('../middleware/authMiddleware');

router.post('/register', userRegister);
router.post('/login', userLogin);
router.post('/send-otp', sendOTP);
router.post('/verify-otp', verifyOTP);
router.post('/admin/login', adminLogin);
router.post('/admin/register', adminRegister);
router.post('/logout', logout);
router.put('/update-password', protect, updatePassword);

module.exports = router;
