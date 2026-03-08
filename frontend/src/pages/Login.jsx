import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Login() {
    const [phone, setPhone] = useState('');
    const [otp, setOtp] = useState('');
    const [step, setStep] = useState(1);
    const [role, setRole] = useState('USER');
    const navigate = useNavigate();

    const handleSendOtp = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/auth/send-otp', { phone });
            setStep(2);
        } catch (err) {
            alert(err.response?.data?.error || 'Error connecting to backend');
        }
    };

    const handleVerifyOtp = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/api/auth/verify-otp', { phone, otp, role });
            const user = res.data.user;

            // Save user data for session
            localStorage.setItem('userPhone', user.phone);
            localStorage.setItem('userRole', user.role);

            if (user.role === 'BUSINESS') navigate('/business');
            else navigate('/user');
        } catch (err) {
            alert(err.response?.data?.error || 'Backend Error: Is your MongoDB Atlas connected?');
        }
    };

    return (
        <div className="glass-panel" style={{ padding: '2rem', maxWidth: '400px', margin: '10vh auto' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Login or Sign Up</h2>
            {step === 1 ? (
                <form onSubmit={handleSendOtp} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <input
                        type="tel"
                        className="input-field"
                        placeholder="Phone Number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                    />
                    <select
                        className="input-field"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                    >
                        <option value="USER">Regular User</option>
                        <option value="BUSINESS">Business Owner</option>
                    </select>
                    <button type="submit" className="btn-primary">Send OTP</button>
                </form>
            ) : (
                <form onSubmit={handleVerifyOtp} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <input
                        type="text"
                        className="input-field"
                        placeholder="Enter OTP (mock: 123456)"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        required
                    />
                    <button type="submit" className="btn-primary">Verify & Login</button>
                </form>
            )}
        </div>
    );
}

export default Login;
