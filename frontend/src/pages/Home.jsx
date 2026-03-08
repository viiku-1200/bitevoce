import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
    return (
        <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center', marginTop: '10vh' }}>
            <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Welcome to BiteVoice.ai</h1>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '2rem' }}>
                The revolutionary two-sided AI voice marketplace.
                <br />Get AI calls, earn coins, or generate feedback campaigns for your business.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <Link to="/login" className="btn-primary" style={{ textDecoration: 'none' }}>Get Started</Link>
            </div>
        </div>
    );
}

export default Home;
