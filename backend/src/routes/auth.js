const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const auth = require('../middleware/auth');
const router = express.Router();

// Signup
router.post('/signup', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const user = new User({ username, email, password });
    await user.save();
    
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET);
    res.status(201).send({ user, token });
  } catch (e) {
    console.error('Signup Error:', e);
    if (e.code === 11000) {
      return res.status(400).send({ message: 'Username or Email already exists' });
    }
    res.status(400).send({ message: e.message || 'Signup failed', error: e });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    
    if (!user) {
      return res.status(400).send({ error: 'Invalid login credentials' });
    }
    
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).send({ error: 'Invalid login credentials' });
    }
    
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET);
    res.send({ user, token });
  } catch (e) {
    console.error('Login Error:', e);
    res.status(400).send({ message: e.message || 'Login failed', error: e });
  }
});

// Get Profile
router.get('/me', auth, async (req, res) => {
  res.send(req.user);
});

module.exports = router;
