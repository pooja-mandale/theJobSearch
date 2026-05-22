const express = require('express');
const router = express.Router();
const { 
    postJob, 
    getJobs, 
    getEmployerJobs, 
    applyForJob, 
    getJobApplicants,
    getJobById,
    getAppliedJobs,
    updateJob,
    deleteJob,
    updateApplicationStatus
} = require('../controller/jobController');
const { protect, employerOnly } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.get('/', getJobs); // Public (for seekers)
router.get('/applied', protect, getAppliedJobs);
router.get('/employer', protect, employerOnly, getEmployerJobs);

router.post('/post', protect, employerOnly, postJob);
router.post('/apply/:id', protect, upload.single('resume'), applyForJob);

router.get('/:id', getJobById);
router.put('/:id', protect, employerOnly, updateJob);
router.delete('/:id', protect, employerOnly, deleteJob);
router.get('/:id/applicants', protect, employerOnly, getJobApplicants);
router.put('/application/:id/status', protect, employerOnly, updateApplicationStatus);

module.exports = router;
