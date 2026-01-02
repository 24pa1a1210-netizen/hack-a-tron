import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Navbar.css';

export default function Navbar() {
    const { currentUser, userRole, logout, loginWithGoogle } = useAuth();
    const location = useLocation();

    const isActive = (path) => location.pathname === path ? 'nav-link active' : 'nav-link';

    return (
        <nav className="navbar">
            <Link to="/" className="navbar-brand">
                Civic<span style={{ color: 'hsl(var(--accent))' }}>Connect</span>
            </Link>

            <div className="navbar-links">
                <Link to="/" className={isActive('/')}>Home</Link>
                <Link to="/public-dashboard" className={isActive('/public-dashboard')}>Public Dashboard</Link>

                {currentUser && userRole === 'citizen' && (
                    <Link to="/report-issue" className={isActive('/report-issue')}>Report Issue</Link>
                )}

                {currentUser && userRole === 'ngo' && (
                    <Link to="/ngo-dashboard" className={isActive('/ngo-dashboard')}>NGO Dashboard</Link>
                )}
            </div>

            <div className="navbar-actions">
                {currentUser ? (
                    <div className="user-menu">
                        <div className="user-avatar" title={currentUser.email}>
                            {currentUser.email.charAt(0).toUpperCase()}
                        </div>
                        <button onClick={logout} className="nav-link" style={{ background: 'none', cursor: 'pointer' }}>
                            Logout
                        </button>
                    </div>
                ) : (
                    <Link to="/login" className="btn-login">
                        Login
                    </Link>
                )}
            </div>
        </nav>
    );
}
