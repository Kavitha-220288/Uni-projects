const express = require('express');
const Contact = require('../models/Contact');

const router = express.Router();

// Get contacts for a user
router.get('/:userId', async (req, res) => {
  try {
    const contacts = await Contact.find({ user: req.params.userId });
    res.json(contacts);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// Add a contact
router.post('/', async (req, res) => {
  try {
    const { userId, name, phone, relation } = req.body;
    const newContact = new Contact({
      user: userId,
      name,
      phone,
      relation
    });

    const contact = await newContact.save();
    res.json(contact);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
