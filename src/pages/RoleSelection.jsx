import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import '../styles/Home.css'; // Reuse card styles

export default function RoleSelection() {
    const { assignRole, currentUser } = useAuth();
    const navigate = useNavigate();

    const handleRoleSelect = async (role) => {
        if (role === 'ngo') {
            navigate('/register-ngo');
        } else {
            await assignRole('citizen');
            navigate('/report-issue');
        }
    };

    if (!currentUser) return <div className="container">Please login first.</div>;

    return (
        <div className="container text-center" style={{ paddingTop: '4rem' }}>
            <h2>Welcome to CivicConnect</h2>
            <p className="hero-subtitle">How would you like to contribute today?</p>

            <div className="features-grid" style={{ maxWidth: '800px', margin: '2rem auto' }}>
                <div className="feature-card" style={{ cursor: 'pointer' }} onClick={() => handleRoleSelect('citizen')}>
                    <h3>🙋 Citizen</h3>
                    <p>I want to report civic issues in my neighborhood.</p>
                    <div className="btn btn-primary" style={{ marginTop: '1rem' }}>Get Started</div>
                </div>

                <div className="feature-card" style={{ cursor: 'pointer' }} onClick={() => handleRoleSelect('ngo')}>
                    <h3>🏢 NGO / Organization</h3>
                    <p>I represent an organization helping to solve issues.</p>
                    <div className="btn btn-secondary" style={{ marginTop: '1rem' }}>Register NGO</div>
                </div>
            </div>
        </div>
    );
}
