const express = require('express');
const router = express.Router();

// Mock Campaigns DB
const campaigns = [
    {
        id: 'camp-123',
        businessId: 'mock-business-id',
        title: 'Restaurant Feedback',
        description: 'Looking for 3 min feedback on our new menu items',
        budget: 50, // coins per call
        status: 'ACTIVE',
        createdAt: new Date()
    }
];

// Get all active campaigns
router.get('/', (req, res) => {
    const activeCampaigns = campaigns.filter(c => c.status === 'ACTIVE');
    res.json(activeCampaigns);
});

// Create a new campaign
router.post('/', (req, res) => {
    const { businessId, title, description, budget } = req.body;

    if (!businessId || !title || !budget) {
        return res.status(400).json({ error: 'Missing required fields' });
    }

    const newCampaign = {
        id: `camp-${Date.now()}`,
        businessId,
        title,
        description,
        budget,
        status: 'ACTIVE',
        createdAt: new Date()
    };

    campaigns.push(newCampaign);
    res.status(201).json(newCampaign);
});

module.exports = router;
