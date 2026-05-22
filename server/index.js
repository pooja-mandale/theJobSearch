const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const bcrypt = require('bcryptjs');
const Admin = require('./model/Admin');

const path = require('path');
dotenv.config();

const app = express();

const allowedOrigins = process.env.ALLOWED_ORIGINS 
    ? process.env.ALLOWED_ORIGINS.split(',') 
    : ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:8081'];

app.use(cors({
    origin: allowedOrigins,
    credentials: true
}));
app.use(express.json());
app.use(cookieParser());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Database Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/jobsearch')
    .then(() => {
        console.log('MongoDB Connected');
        seedAdmin();
    })
    .catch(err => console.log('MongoDB connection error:', err));

// Admin Seeding Function
const seedAdmin = async () => {
    try {
        const adminCount = await Admin.countDocuments();
        if (adminCount === 0) {
            const hashedPassword = await bcrypt.hash('admin123', 10);
            await Admin.create({
                email: 'admin@jobsearch.com',
                password: hashedPassword
            });
            console.log('Default admin created: admin@jobsearch.com / admin123');
        }
    } catch (error) {
        console.error('Error seeding admin:', error);
    }
};

// Routes
app.use('/api/auth', require('./routes/auth.route.js'));
app.use('/api/admin', require('./routes/admin.route.js'));
app.use('/api/jobs', require('./routes/job.route.js'));
app.use('/api/users', require('./routes/user.route.js'));
app.use('/api/contacts', require('./routes/contact.route.js'));

// Error Middleware
app.use((err, req, res, next) => {
    console.error('Unhandled Error:', err);
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    res.status(statusCode).json({
        message: err.message,
        stack: process.env.NODE_ENV === 'production' ? null : err.stack,
    });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server fully operational on port ${PORT}`);
    console.log(`📡 Allowed Origins: ${allowedOrigins.join(', ')}`);
});
