const User = require('../model/User');
const Job = require('../model/Job');
const asyncHandler = require('express-async-handler');

// @desc    Get All Users
exports.getAllUsers = asyncHandler(async (req, res) => {
    const users = await User.find({}).sort('-createdAt');
    res.json(users);
});

// @desc    Block/Unblock User
exports.toggleBlockUser = asyncHandler(async (req, res) => {
    const user = await User.findById(req.params.id);
    if (user) {
        user.isBlocked = !user.isBlocked;
        await user.save();
        res.json({ message: `User ${user.isBlocked ? 'blocked' : 'unblocked'}` });
    } else {
        res.status(404);
        throw new Error('User not found');
    }
});

// @desc    Get All Jobs for Approval
exports.getAllJobsAdmin = asyncHandler(async (req, res) => {
    const jobs = await Job.find({}).populate('employer', 'name mobile').sort('-createdAt');
    res.json(jobs);
});

// @desc    Approve/Reject Job
exports.updateJobStatus = asyncHandler(async (req, res) => {
    const { status } = req.body;
    const job = await Job.findByIdAndUpdate(
        req.params.id,
        { status },
        { new: true }
    );
    
    if (job) {
        res.json({ message: `Job status updated to ${status}` });
    } else {
        res.status(404);
        throw new Error('Job not found');
    }
});

// @desc    Get Dashboard Stats
exports.getDashboardStats = asyncHandler(async (req, res) => {
    const totalUsers = await User.countDocuments({});
    const totalJobs = await Job.countDocuments({});
    const pendingJobs = await Job.countDocuments({ status: 'pending' });
    const activeJobs = await Job.countDocuments({ status: 'active' });
    
    // Count total applications across all jobs
    const jobs = await Job.find({}, 'applicants');
    const totalApplications = jobs.reduce((acc, job) => acc + (job.applicants?.length || 0), 0);

    res.json({
        totalUsers,
        totalJobs,
        pendingJobs,
        activeJobs,
        totalApplications
    });
});

// @desc    Delete Job (Admin)
exports.deleteJobAdmin = asyncHandler(async (req, res) => {
    const job = await Job.findById(req.params.id);
    if (job) {
        await job.deleteOne();
        res.json({ message: 'Job deleted successfully' });
    } else {
        res.status(404);
        throw new Error('Job not found');
    }
});
