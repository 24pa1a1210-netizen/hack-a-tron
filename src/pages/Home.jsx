import React from 'react';
import '../styles/Home.css';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

export default function Home() {
    const { currentUser } = useAuth();

    return (
        <div className="hero-section">
            <div className="container text-center">
                <h1 className="hero-title">
                    Connect for a <span className="highlight">Better Community</span>
                </h1>
                <p className="hero-subtitle">
                    Smart Civic Issue Reporter connects citizens with local NGOs to solve issues faster.
                    Report pollution, infrastructure, and social issues in seconds.
                </p>

                <div className="hero-actions">
                    <Link to="/public-dashboard" className="btn btn-secondary">
                        View Live Map
                    </Link>
                    <Link to="/report-issue" className="btn btn-primary">
                        Report an Issue
                    </Link>
                </div>

                <div className="features-grid">
                    <div className="feature-card">
                        <h3>📍 Pin It</h3>
                        <p>Locate issues on the map instantly</p>
                    </div>
                    <div className="feature-card">
                        <h3>🤝 Match</h3>
                        <p>We auto-match with local NGOs</p>
                    </div>
                    <div className="feature-card">
                        <h3>✅ Solve</h3>
                        <p>Track resolution and see impact</p>
                    </div>
                </div>

                <div style={{ marginTop: '5rem', marginBottom: '3rem' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Community Impact</h2>
                    <p style={{ color: 'hsl(var(--text-muted))', maxWidth: '600px', margin: '0 auto 3rem' }}>
                        See how citizens and NGOs are transforming neighborhoods together.
                    </p>

                    <div style={{ display: 'flex', justifyContent: 'center', gap: '4rem', flexWrap: 'wrap', marginBottom: '4rem' }}>
                        <div>
                            <div style={{ fontSize: '3rem', fontWeight: 'bold', color: 'hsl(var(--primary))' }}>1,240+</div>
                            <div style={{ color: 'hsl(var(--text-muted))' }}>Issues Reported</div>
                        </div>
                        <div>
                            <div style={{ fontSize: '3rem', fontWeight: 'bold', color: 'hsl(var(--secondary))' }}>850+</div>
                            <div style={{ color: 'hsl(var(--text-muted))' }}>Resolved Successfully</div>
                        </div>
                        <div>
                            <div style={{ fontSize: '3rem', fontWeight: 'bold', color: 'hsl(var(--accent))' }}>120</div>
                            <div style={{ color: 'hsl(var(--text-muted))' }}>Active NGOs</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
