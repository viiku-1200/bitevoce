import React, { useState, useEffect } from 'react';
import axios from 'axios';

function BusinessDashboard() {
    const [campaigns, setCampaigns] = useState([]);
    const [title, setTitle] = useState('');
    const [budget, setBudget] = useState(50);

    useEffect(() => {
        fetchCampaigns();
    }, []);

    const fetchCampaigns = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/campaigns');
            setCampaigns(res.data);
        } catch (e) {
            console.error(e);
        }
    };

    const handleCreateCampaign = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/campaigns', {
                businessId: '64b1f48f438c3e031ca31337', // A valid 24-character hex string for mongoose ObjectId
                title,
                description: 'Mock Description',
                budget
            });
            setTitle('');
            fetchCampaigns();
        } catch (e) {
            alert('Error creating campaign');
        }
    };

    return (
        <div className="glass-panel" style={{ padding: '2rem' }}>
            <h2>Business Dashboard</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Create feedback campaigns and list your services.</p>

            <form onSubmit={handleCreateCampaign} style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px' }}>
                <input
                    className="input-field"
                    placeholder="Campaign Title (e.g. Try our new App)"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    required
                />
                <input
                    className="input-field"
                    type="number"
                    placeholder="Coins per call"
                    value={budget}
                    onChange={e => setBudget(Number(e.target.value))}
                    style={{ width: '150px' }}
                />
                <button type="submit" className="btn-primary" style={{ whiteSpace: 'nowrap' }}>Create Campaign</button>
            </form>

            <h3>Active Campaigns</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
                {campaigns.length === 0 && <p style={{ color: 'var(--text-muted)' }}>No campaigns found.</p>}
                {campaigns.map(c => (
                    <div key={c._id} style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '8px', display: 'flex', justifyContent: 'space-between' }}>
                        <div>
                            <h4 style={{ margin: '0 0 0.5rem 0' }}>{c.title}</h4>
                            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>Budget: {c.budget} coins/call</p>
                        </div>
                        <span style={{ color: 'var(--success)', fontWeight: 'bold' }}>{c.status}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default BusinessDashboard;
