import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import BusinessDashboard from './pages/BusinessDashboard';
import UserDashboard from './pages/UserDashboard';
import CallRoom from './pages/CallRoom';

function App() {
  return (
    <div className="app-container">
      <nav className="glass-panel" style={{ padding: '1rem', margin: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', background: 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))', WebkitBackgroundClip: 'text', color: 'transparent' }}>
          BiteVoice.ai
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link to="/" style={{ color: 'var(--text-main)', textDecoration: 'none', padding: '10px' }}>Home</Link>
          <Link to="/login" className="btn-primary" style={{ textDecoration: 'none' }}>Login</Link>
        </div>
      </nav>

      <main style={{ flex: 1, padding: '2rem' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/business" element={<BusinessDashboard />} />
          <Route path="/user" element={<UserDashboard />} />
          <Route path="/call/:roomName" element={<CallRoom />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
