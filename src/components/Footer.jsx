
import React from 'react';

export default function Footer() {
    return (
        <footer style={{
            padding: '2rem 0',
            background: 'hsl(var(--bg-card))',
            marginTop: 'auto',
            borderTop: '1px solid hsl(var(--text-muted) / 0.1)',
            textAlign: 'center',
            color: 'hsl(var(--text-muted))'
        }}>
            <div className="container">
                <p>&copy; {new Date().getFullYear()} Civic Connect. Open Source for Community Good.</p>
                <div style={{ marginTop: '0.5rem', display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                    <a href="#" className="nav-link">About</a>
                    <a href="#" className="nav-link">Privacy</a>
                    <a href="#" className="nav-link">Contact</a>
                </div>
            </div>
        </footer>
    );
}
