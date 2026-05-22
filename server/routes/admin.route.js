const express = require('express');
const router = express.Router();
const { 
    getAllUsers, 
    toggleBlockUser, 
    getAllJobsAdmin, 
    updateJobStatus, 
    getDashboardStats,
    deleteJobAdmin
} = require('../controller/adminController');
const { getContacts, deleteContact } = require('../controller/contactController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.use(protect, adminOnly);

router.get('/users', getAllUsers);
router.put('/users/:id/block', toggleBlockUser);
router.get('/jobs', getAllJobsAdmin);
router.put('/jobs/:id/status', updateJobStatus);
router.delete('/jobs/:id', deleteJobAdmin);
router.get('/stats', getDashboardStats);

// Contact/Messages routes
router.get('/contacts', getContacts);
router.delete('/contacts/:id', deleteContact);

module.exports = router;
