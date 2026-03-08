const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Mock sending OTP
router.post('/send-otp', async (req, res) => {
    const { phone } = req.body;
    if (!phone) return res.status(400).json({ error: 'Phone number is required' });

    // In a real app, integrate Twilio here.
    // We'll just mock it as successful.
    res.json({ message: 'OTP sent successfully (mocked: 123456)' });
});

// Verify OTP and Login/Signup
router.post('/verify-otp', async (req, res) => {
    const { phone, otp, role } = req.body;
    if (otp !== '123456') {
        return res.status(400).json({ error: 'Invalid OTP' });
    }

    try {
        let user = await User.findOne({ phone });
        if (!user) {
            if (!role) {
                return res.status(400).json({ error: 'Role is required for new users (BUSINESS or USER)' });
            }
            user = new User({ phone, role });
            await user.save();
        }

        // In a real app, return a JWT token here.
        res.json({ message: 'Authenticated', user });
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Get user profile
router.get('/user/:phone', async (req, res) => {
    try {
        const user = await User.findOne({ phone: req.params.phone });
        if (!user) return res.status(404).json({ error: 'User not found' });
        res.json(user);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Add coins to user (mock utility for feedback)
router.post('/add-coins', async (req, res) => {
    try {
        const { phone, amount } = req.body;
        const user = await User.findOne({ phone });
        if (!user) return res.status(404).json({ error: 'User not found' });

        user.coins += amount;
        await user.save();

        res.json({ message: 'Coins added', coins: user.coins });
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
