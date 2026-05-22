const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
    job: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    education: { type: String, required: true },
    location: { type: String, required: true },
    experience: { type: String, required: true },
    previousCompany: { type: String },
    skills: [String],
    resume: { type: String, required: true }, // File path to uploaded resume
    portfolioLink: { type: String },
    coverLetter: { type: String },
    status: { type: String, enum: ['pending', 'reviewed', 'accepted', 'rejected'], default: 'pending' }
}, { timestamps: true });

module.exports = mongoose.model('Application', applicationSchema);
