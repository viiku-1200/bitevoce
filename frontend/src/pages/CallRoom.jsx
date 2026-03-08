import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    LiveKitRoom,
    VideoConference,
    RoomAudioRenderer,
} from '@livekit/components-react';
import '@livekit/components-styles';
import axios from 'axios';

function CallRoom() {
    const { roomName } = useParams();
    const navigate = useNavigate();
    const [token, setToken] = useState('');
    const [showFeedback, setShowFeedback] = useState(false);
    const [feedback, setFeedback] = useState('');

    useEffect(() => {
        // Fetch token from our backend
        const getToken = async () => {
            try {
                const participantName = `User_${Math.floor(Math.random() * 1000)}`;
                const res = await axios.post('http://localhost:5000/api/livekit/getToken', {
                    roomName,
                    participantName
                });
                setToken(res.data.token);
            } catch (e) {
                console.error('Error fetching token:', e);
                alert('Could not join room. Is backend running?');
            }
        };
        getToken();
    }, [roomName]);

    const handleSubmitFeedback = async (e) => {
        e.preventDefault();
        try {
            const phone = localStorage.getItem('userPhone');
            if (phone) {
                await axios.post('http://localhost:5000/api/auth/add-coins', {
                    phone,
                    amount: 50 // In a real app, this amount comes from the campaign budget
                });
            }
            alert('Feedback submitted! You earned 50 coins.');
            navigate('/user');
        } catch (err) {
            alert('Error submitting feedback');
            navigate('/user');
        }
    };

    if (showFeedback) {
        return (
            <div className="glass-panel" style={{ padding: '2rem', maxWidth: '500px', margin: '10vh auto' }}>
                <h2>Call Ended</h2>
                <p style={{ color: 'var(--text-muted)' }}>Please provide your feedback for this campaign to earn your coins.</p>
                <form onSubmit={handleSubmitFeedback} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <textarea
                        className="input-field"
                        rows="5"
                        placeholder="What did you think about the product/service?"
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        required
                        style={{ resize: 'vertical' }}
                    />
                    <button type="submit" className="btn-primary">Submit & Earn Coins</button>
                </form>
            </div>
        );
    }

    if (token === '') {
        return (
            <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center', marginTop: '10vh' }}>
                <h2>Connecting to AI Voice Agent...</h2>
            </div>
        );
    }

    return (
        <div className="glass-panel" style={{ padding: '0', height: '80vh', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <div style={{ padding: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between' }}>
                <h2 style={{ margin: 0 }}>Active Call: {roomName}</h2>
                <button className="btn-primary" style={{ background: 'var(--danger)' }} onClick={() => setShowFeedback(true)}>
                    End Call
                </button>
            </div>

            <LiveKitRoom
                video={false} // Voice only
                audio={true}
                token={token}
                serverUrl="ws://localhost:7880"
                data-lk-theme="default"
                style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
            >
                <VideoConference />
                <RoomAudioRenderer />
            </LiveKitRoom>
        </div>
    );
}

export default CallRoom;
