const express = require('express');
const router = express.Router();
const { AccessToken } = require('livekit-server-sdk');

router.post('/getToken', async (req, res) => {
    const { roomName, participantName } = req.body;
    if (!roomName || !participantName) {
        return res.status(400).json({ error: 'roomName and participantName are required' });
    }

    const at = new AccessToken(
        process.env.LIVEKIT_API_KEY,
        process.env.LIVEKIT_API_SECRET,
        {
            identity: participantName,
        }
    );

    at.addGrant({ roomJoin: true, room: roomName });

    const token = await at.toJwt();
    res.json({ token });
});

module.exports = router;
