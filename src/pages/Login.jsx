import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import '../styles/Forms.css';

export default function Login() {
    const { loginWithGoogle } = useAuth(); // We can also add email/pass login in context later
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleGoogleLogin = async () => {
        try {
            setLoading(true);
            await loginWithGoogle(); // Handles demo fallback internally
            // AuthContext 'currentUser' change will trigger redirect logic if we had protected routes, 
            // but here we just wait or redirect manually.
            navigate('/role-selection');
        } catch (error) {
            console.error("Login Error", error);
        } finally {
            setLoading(false);
        }
    };

    const handleEmailLogin = (e) => {
        e.preventDefault();
        setLoading(true);
        // Simulate email login
        setTimeout(() => {
            alert("Email login simulating... (Falling back to Demo User for now)");
            handleGoogleLogin();
        }, 1000);
    };

    return (
        <div className="container">
            <div className="form-container" style={{ maxWidth: '400px', marginTop: '4rem' }}>
                <h2 className="form-title">Login to CivicConnect</h2>

                <form onSubmit={handleEmailLogin}>
                    <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <input
                            type="email"
                            className="form-input"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="citizen@example.com"
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <input
                            type="password"
                            className="form-input"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                        />
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ width: '100%', marginBottom: '1rem' }} disabled={loading}>
                        {loading ? 'Signing in...' : 'Sign In with Email'}
                    </button>
                </form>

                <div style={{ textAlign: 'center', margin: '1rem 0', color: 'hsl(var(--text-muted))' }}>
                    OR
                </div>

                <button
                    onClick={handleGoogleLogin}
                    className="btn btn-secondary"
                    style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
                    disabled={loading}
                >
                    <span>🔵</span> Sign In with Google
                </button>

                <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.9rem', color: 'hsl(var(--text-muted))' }}>
                    Don't have an account? <span style={{ color: 'hsl(var(--primary))', cursor: 'pointer' }}>Sign up</span>
                </p>
            </div>
        </div>
    );
}
