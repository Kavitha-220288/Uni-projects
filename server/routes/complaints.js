const express = require('express');
const multer = require('multer');
const path = require('path');
const Complaint = require('../models/Complaint');

const router = express.Router();

// Set up storage engine for multer
const storage = multer.diskStorage({
  destination: './uploads/',
  filename: function(req, file, cb){
    cb(null, file.fieldname + '-' + Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage: storage });

// Submit a new complaint
router.post('/', upload.array('evidence', 5), async (req, res) => {
  try {
    const { type, location, description, userId } = req.body;
    
    // Get file paths
    const evidenceUrls = req.files ? req.files.map(file => file.path) : [];

    const newComplaint = new Complaint({
      user: userId || null,
      type,
      location,
      description,
      evidenceUrls
    });

    const complaint = await newComplaint.save();
    res.json(complaint);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
