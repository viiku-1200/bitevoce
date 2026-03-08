const mongoose = require('mongoose');

const callLogSchema = new mongoose.Schema({
    campaignId: { type: mongoose.Schema.Types.ObjectId, ref: 'Campaign', required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    duration: { type: Number },
    status: { type: String, enum: ['COMPLETED', 'MISSED', 'FAILED'], default: 'COMPLETED' },
    feedback: { type: String },
    earnedCoins: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('CallLog', callLogSchema);
