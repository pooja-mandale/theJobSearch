const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    mobile: { type: String },
    role: { type: String, enum: ['seeker', 'employer'], default: 'seeker' },
    skills: [String],
    location: { type: String },
    experience: { type: String },
    profileImage: { type: String },
    companyName: { type: String }, // For employers
    companyDescription: { type: String },
    teamSize: { type: String },
    isBlocked: { type: Boolean, default: false },
    showContactNumber: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
