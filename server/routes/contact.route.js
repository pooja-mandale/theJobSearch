const express = require('express');
const router = express.Router();
const { submitContactForm, getContacts, deleteContact } = require('../controller/contactController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.post('/', submitContactForm);
router.get('/', protect, adminOnly, getContacts);
router.delete('/:id', protect, adminOnly, deleteContact);

module.exports = router;
