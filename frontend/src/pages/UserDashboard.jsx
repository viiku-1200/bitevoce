import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function UserDashboard() {
    const navigate = useNavigate();
    const [campaigns, setCampaigns] = useState([]);
    const [coins, setCoins] = useState(0);

    useEffect(() => {
        const fetchCampaigns = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/campaigns');
                setCampaigns(res.data);
            } catch (e) {
                console.error(e);
            }
        };

        const fetchUserStats = async () => {
            const phone = localStorage.getItem('userPhone');
            if (!phone) return;
            try {
                const res = await axios.get(`http://localhost:5000/api/auth/user/${phone}`);
                setCoins(res.data.coins);
            } catch (e) {
                console.error(e);
            }
        };

        fetchCampaigns();
        fetchUserStats();
    }, []);

    return (
        <div className="glass-panel" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2>User Dashboard</h2>
                <div style={{ background: 'rgba(255,255,255,0.1)', padding: '5px 15px', borderRadius: '20px' }}>
                    💰 {coins} Coins
                </div>
            </div>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Accept available calls to provide feedback and earn coins.</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {campaigns.length === 0 && <p>No campaigns available right now.</p>}
                {campaigns.map(c => (
                    <div key={c._id} style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <h3 style={{ margin: '0 0 0.5rem 0' }}>{c.title}</h3>
                            <p style={{ color: 'var(--text-muted)', margin: 0 }}>Earn: {c.budget} coins</p>
                        </div>
                        <button className="btn-primary" onClick={() => navigate(`/call/${c._id}`)}>Accept Call</button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default UserDashboard;
