const Contact = require('../model/Contact');

exports.submitContactForm = async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;
        const newContact = await Contact.create({ name, email, subject, message });
        res.status(201).json({ message: 'Message sent successfully', data: newContact });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getContacts = async (req, res) => {
    try {
        const contacts = await Contact.find().sort({ createdAt: -1 });
        res.status(200).json(contacts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.deleteContact = async (req, res) => {
    try {
        await Contact.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: 'Contact deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
