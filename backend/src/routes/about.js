const express = require('express');
const router = express.Router();
const About = require('../models/About');

// Get about information
router.get('/', async (req, res) => {
  try {
    let about = await About.findOne();
    if (!about) {
      about = new About();
      await about.save();
    }
    res.json(about);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update about information
router.put('/', async (req, res) => {
  try {
    let about = await About.findOne();
    if (!about) {
      about = new About(req.body);
    } else {
      Object.assign(about, { ...req.body, updatedAt: new Date() });
    }
    const updated = await about.save();
    res.json(updated);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
