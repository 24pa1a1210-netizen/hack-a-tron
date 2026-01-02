import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../services/firebase';
import { collection, query, where, getDocs, doc, updateDoc } from 'firebase/firestore';

export default function NGODashboard() {
    const { currentUser } = useAuth();
    const [assignments, setAssignments] = useState([]);
    const [loading, setLoading] = useState(true);

    // In a real app with "notifications" collection, we'd query that.
    // For this demo, we'll query 'issues' directly that might match or are unassigned to simulate.
    // OR, we can assume the Cloud Function has created "notifications" for us.

    // Let's SIMULATE fetching "Matched" issues or Notifications
    useEffect(() => {
        if (currentUser) {
            fetchAssignments();
        }
    }, [currentUser]);

    const fetchAssignments = async () => {
        // Ideally: query(collection(db, 'notifications'), where('ngoId', '==', currentUser.uid))
        // Fallback for demo: Fetch all 'new' issues to show list
        try {
            const q = query(collection(db, 'issues'), where('status', '==', 'new')); // Simplified for demo
            const snapshot = await getDocs(q);
            const list = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
            setAssignments(list);
        } catch (e) {
            console.warn("Firebase error, using mock data for demo.");
            import('../services/mockData').then(({ mockIssues }) => {
                // Show 'new' mock issues as assignments
                setAssignments(mockIssues.filter(i => i.status === 'new'));
            });
        } finally {
            setLoading(false);
        }
    };

    const handleStatusUpdate = async (issueId, newStatus) => {
        try {
            await updateDoc(doc(db, 'issues', issueId), {
                status: newStatus
            });
            // Update local state
            setAssignments(prev => prev.map(i => i.id === issueId ? { ...i, status: newStatus } : i));
            if (newStatus === 'resolved') {
                alert("Great job! Issue marked as resolved.");
            }
        } catch (e) {
            console.error("Error updating status", e);
        }
    };

    return (
        <div className="container" style={{ padding: '2rem 0' }}>
            <h2>NGO Dashboard</h2>
            <p style={{ color: 'var(--text-muted)' }}>Welcome, {currentUser?.email}</p>

            <div style={{ marginTop: '2rem' }}>
                <h3>Matched Issues (Action Required)</h3>

                {loading ? <p>Loading...</p> : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {assignments.length === 0 ? <p>No new matched issues found.</p> : assignments.map(issue => (
                            <div key={issue.id} style={{
                                padding: '1.5rem',
                                background: 'white',
                                borderRadius: '12px',
                                boxShadow: 'var(--shadow-sm)',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                flexWrap: 'wrap',
                                gap: '1rem'
                            }}>
                                <div style={{ flex: 1 }}>
                                    <h4 style={{ marginBottom: '0.5rem' }}>{issue.title}</h4>
                                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                                        Category: {issue.category} | Reported: {issue.createdAt?.toDate().toLocaleDateString()}
                                    </p>
                                    <p>{issue.description}</p>
                                </div>

                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    {issue.status === 'new' && (
                                        <button
                                            onClick={() => handleStatusUpdate(issue.id, 'in-progress')}
                                            className="btn"
                                            style={{ background: 'var(--primary)', color: 'white' }}
                                        >
                                            Accept & Start
                                        </button>
                                    )}
                                    {issue.status === 'in-progress' && (
                                        <button
                                            onClick={() => handleStatusUpdate(issue.id, 'resolved')}
                                            className="btn"
                                            style={{ background: 'var(--secondary)', color: 'white' }}
                                        >
                                            Mark Resolved
                                        </button>
                                    )}
                                    <a
                                        href={`https://www.google.com/maps/search/?api=1&query=${issue.location?.lat},${issue.location?.lng}`}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="btn btn-secondary"
                                    >
                                        Navigate
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
