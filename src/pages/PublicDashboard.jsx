import React, { useState, useEffect } from 'react';
import CustomMap from '../components/CustomMap';
import { db } from '../services/firebase';
import { collection, getDocs, query, where } from 'firebase/firestore';
import '../styles/Home.css'; // Reusing some button styles

export default function PublicDashboard() {
    const [issues, setIssues] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        fetchIssues();
    }, [filter]);

    const fetchIssues = async () => {
        setLoading(true);
        try {
            let q = collection(db, 'issues');
            // Simple client-side filtering or basic queries for now
            // In real app, composite indexes required for complex queries

            const snapshot = await getDocs(q);
            const issuesList = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data(),
                // Format for map marker
                lat: doc.data().location.lat,
                lng: doc.data().location.lng,
                title: doc.data().title
            }));

            if (filter !== 'all') {
                setIssues(issuesList.filter(i => i.status === filter));
            } else {
                setIssues(issuesList);
            }
        } catch (err) {
            console.warn("Firebase not connected or error fetching. Loading DEMO data.");
            // Fallback to Mock Data
            import('../services/mockData').then(({ mockIssues }) => {
                if (filter !== 'all') {
                    setIssues(mockIssues.filter(i => i.status === filter));
                } else {
                    setIssues(mockIssues);
                }
            });
        } finally {
            setLoading(false);
        }
    };

    const stats = {
        total: issues.length,
        resolved: issues.filter(i => i.status === 'resolved').length,
        unadopted: issues.filter(i => i.status === 'unadopted' || i.status === 'new').length
    };

    return (
        <div className="container" style={{ paddingTop: '2rem' }}>
            <div className="flex justify-between items-center" style={{ marginBottom: '2rem' }}>
                <h2>Public Transparency Dashboard</h2>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <div className="stat-badge">Total: <strong>{stats.total}</strong></div>
                    <div className="stat-badge success">Resolved: <strong>{stats.resolved}</strong></div>
                    <div className="stat-badge warn">Open: <strong>{stats.unadopted}</strong></div>
                </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                <button onClick={() => setFilter('all')} className={`btn ${filter === 'all' ? 'btn-primary' : 'btn-secondary'}`}>All</button>
                <button onClick={() => setFilter('resolved')} className={`btn ${filter === 'resolved' ? 'btn-primary' : 'btn-secondary'}`}>Resolved</button>
                <button onClick={() => setFilter('new')} className={`btn ${filter === 'new' ? 'btn-primary' : 'btn-secondary'}`}>New</button>
            </div>

            <div style={{ boxShadow: 'var(--shadow-lg)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
                <CustomMap
                    mode="view"
                    markers={issues}
                    center={issues.length > 0 ? [issues[0].lat, issues[0].lng] : [51.505, -0.09]}
                />
            </div>

            <div style={{ marginTop: '2rem' }}>
                <h3>Recent Issues</h3>
                <div className="features-grid">
                    {issues.slice(0, 6).map(issue => ( // Show top 6
                        <div key={issue.id} className="feature-card" style={{ textAlign: 'left' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <span className="badge">{issue.category}</span>
                                <span className={`status-dot ${issue.status}`}></span>
                            </div>
                            <h4>{issue.title}</h4>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{issue.description.substring(0, 80)}...</p>
                            {issue.imageUrl && <img src={issue.imageUrl} alt="Issue" style={{ width: '100%', height: '150px', objectFit: 'cover', marginTop: '1rem', borderRadius: '4px' }} />}
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
          .stat-badge {
              padding: 0.5rem 1rem;
              background: #f0f0f0;
              border-radius: 20px;
              font-size: 0.9rem;
          }
          .stat-badge.success { background: #d4edda; color: #155724; }
          .stat-badge.warn { background: #fff3cd; color: #856404; }
          .badge { font-size: 0.8rem; text-transform: uppercase; background: #eee; padding: 2px 6px; borderRadius: 4px; }
          .status-dot { height: 10px; width: 10px; border-radius: 50%; background: grey; }
          .status-dot.resolved { background: var(--secondary); }
          .status-dot.new { background: var(--accent); }
      `}</style>
        </div>
    );
}
