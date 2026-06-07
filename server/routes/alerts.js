const express = require('express');
const Alert = require('../models/Alert');
// const auth = require('../middleware/auth'); // Mocking auth for now to allow easy testing

const router = express.Router();

// Trigger SOS Alert
router.post('/', async (req, res) => {
  try {
    const { userId, location } = req.body;
    
    const newAlert = new Alert({
      user: userId,
      location,
      status: 'active'
    });

    const alert = await newAlert.save();
    res.json(alert);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// Get Active Alerts (For Volunteers)
router.get('/', async (req, res) => {
  try {
    const alerts = await Alert.find({ status: 'active' }).populate('user', ['firstName', 'phone']);
    res.json(alerts);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// Accept an Alert (Responder)
router.put('/:id/accept', async (req, res) => {
  try {
    const { responderId } = req.body;
    let alert = await Alert.findById(req.params.id);
    
    if (!alert) return res.status(404).json({ msg: 'Alert not found' });
    if (alert.status !== 'active') return res.status(400).json({ msg: 'Alert already being handled' });

    alert.status = 'assigned';
    alert.responders.push(responderId);
    await alert.save();

    res.json(alert);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
