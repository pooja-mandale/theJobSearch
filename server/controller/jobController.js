const mongoose = require('mongoose');
const Job = require('../model/Job');
const Application = require('../model/Application');
const asyncHandler = require('express-async-handler');

// @desc    Post a Job (Employer)
exports.postJob = asyncHandler(async (req, res) => {
    const { 
        title, company, description, location, district, salary, type, 
        companyEmail, companyContact, showContact, showSalary, requiredSkills,
        isPaid, jobCharges
    } = req.body;
    
    if (!title || !company || !description || !location || !district || !companyEmail) {
        res.status(400);
        throw new Error('Please fill all required fields (Title, Company, Description, Location, District, Email)');
    }

    const job = await Job.create({
        employer: new mongoose.Types.ObjectId(req.user._id),
        title,
        company,
        description,
        location,
        district,
        salary,
        type,
        companyEmail,
        companyContact,
        showContact: showContact !== undefined ? showContact : true,
        showSalary: showSalary !== undefined ? showSalary : true,
        isPaid: isPaid !== undefined ? isPaid : false,
        jobCharges: jobCharges || '',
        requiredSkills
    });

    res.status(201).json(job);
});

// @desc    Get Jobs (Seeker)
exports.getJobs = asyncHandler(async (req, res) => {
    const { location, keyword, type } = req.query;
    let query = { };
    
    if (location) {
        query.location = { $regex: location, $options: 'i' };
    }

    if (req.query.district) {
        query.district = { $regex: req.query.district, $options: 'i' };
    }

    if (keyword) {
        query.$or = [
            { title: { $regex: keyword, $options: 'i' } },
            { company: { $regex: keyword, $options: 'i' } }
        ];
    }

    if (type) {
        query.type = type;
    }

    const jobs = await Job.find({ ...query, status: 'active' })
        .populate('employer', 'profileImage')
        .sort('-createdAt');
    res.json(jobs);
});

exports.getEmployerJobs = asyncHandler(async (req, res) => {
    // Find all jobs posted by this employer (any status)
    const jobs = await Job.find({ employer: req.user._id }).sort('-createdAt');
    
    res.json(jobs || []);
});

// @desc    Get Single Job Details
exports.getJobById = asyncHandler(async (req, res) => {
    const job = await Job.findById(req.params.id).populate('employer', 'name mobile profileImage');
    if (job) {
        res.json(job);
    } else {
        res.status(404);
        throw new Error('Job not found');
    }
});

// @desc    Apply for Job (Seeker)
exports.applyForJob = asyncHandler(async (req, res) => {
    const { 
        fullName, 
        email,
        education, 
        location, 
        experience, 
        previousCompany, 
        skills, 
        portfolioLink, 
        coverLetter 
    } = req.body || {};
    
    // Check for uploaded file
    const resumePath = req.file ? `/uploads/${req.file.filename}` : null;

    if (!resumePath) {
        res.status(400);
        throw new Error('Please upload your resume');
    }

    // Fallback to user profile data if not provided in the application body
    const finalFullName = fullName || req.user.name;
    const finalEmail = email || req.user.email;
    const finalEducation = education || 'Not Specified';
    const finalLocation = location || req.user.location;
    const finalExperience = experience || req.user.experience;
    const finalSkills = (skills && skills.length > 0) ? (Array.isArray(skills) ? skills : skills.split(',')) : req.user.skills;

    if (!finalExperience) {
        res.status(400);
        throw new Error('Please provide your experience details.');
    }

    const job = await Job.findById(req.params.id);
    if (!job) {
        res.status(404);
        throw new Error('Job not found');
    }

    // Check if already applied
    const existingApplication = await Application.findOne({ 
        job: req.params.id, 
        user: req.user._id 
    });

    if (existingApplication) {
        res.status(400);
        throw new Error('Already applied for this job');
    }

    // Create Application
    const application = await Application.create({
        job: req.params.id,
        user: req.user._id,
        fullName: finalFullName,
        email: finalEmail,
        education: finalEducation,
        location: finalLocation,
        experience: finalExperience,
        previousCompany,
        skills: finalSkills,
        resume: resumePath,
        portfolioLink,
        coverLetter
    });

    // Add to job applicants list
    if (!job.applicants.includes(req.user._id)) {
        job.applicants.push(req.user._id);
        await job.save();
    }

    res.json({ message: 'Applied successfully', application });
});

// @desc    Get Job Applicants (Employer)
exports.getJobApplicants = asyncHandler(async (req, res) => {
    const applications = await Application.find({ job: req.params.id })
        .populate('user', 'name email mobile skills location experience showContactNumber profileImage');
    
    const job = await Job.findById(req.params.id);
    if (!job) {
        res.status(404);
        throw new Error('Job not found');
    }

    if (job.employer.toString() !== req.user._id.toString()) {
        res.status(403);
        throw new Error('Not authorized');
    }

    res.json(applications);
});

// @desc    Get Applied Jobs (Seeker)
exports.getAppliedJobs = asyncHandler(async (req, res) => {
    const applications = await Application.find({ user: req.user._id })
        .populate({
            path: 'job',
            populate: { path: 'employer', select: 'profileImage' }
        })
        .sort('-createdAt');
    
    // Return the jobs from applications
    const jobs = applications.map(app => ({
        ...app.job._doc,
        applicationStatus: app.status,
        applicationDate: app.createdAt
    }));
    
    res.json(jobs);
});
// @desc    Update Job (Employer)
exports.updateJob = asyncHandler(async (req, res) => {
    const job = await Job.findById(req.params.id);

    if (!job) {
        res.status(404);
        throw new Error('Job not found');
    }

    if (job.employer.toString() !== req.user._id.toString()) {
        res.status(403);
        throw new Error('Not authorized to update this job');
    }

    const updatedJob = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedJob);
});

// @desc    Delete Job (Employer)
exports.deleteJob = asyncHandler(async (req, res) => {
    const job = await Job.findById(req.params.id);

    if (!job) {
        res.status(404);
        throw new Error('Job not found');
    }

    if (job.employer.toString() !== req.user._id.toString()) {
        res.status(403);
        throw new Error('Not authorized to delete this job');
    }

    await Application.deleteMany({ job: req.params.id });
    await job.deleteOne();
    
    res.json({ message: 'Job and associated applications removed' });
});
// @desc    Update Application Status (Employer)
exports.updateApplicationStatus = asyncHandler(async (req, res) => {
    const { status } = req.body;
    
    if (!['pending', 'reviewed', 'accepted', 'rejected'].includes(status)) {
        res.status(400);
        throw new Error('Invalid status');
    }

    const application = await Application.findById(req.params.id).populate('job');
    if (!application) {
        res.status(404);
        throw new Error('Application not found');
    }

    // Check if the current user is the employer of the job associated with this application
    if (application.job.employer.toString() !== req.user._id.toString()) {
        res.status(403);
        throw new Error('Not authorized to update this application');
    }

    application.status = status;
    await application.save();

    res.json({ message: `Application ${status}`, application });
});
