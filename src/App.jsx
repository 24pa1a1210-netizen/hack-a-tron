import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import RegisterNGO from './pages/RegisterNGO';
import ReportIssue from './pages/ReportIssue';
import NGODashboard from './pages/NGODashboard';
import PublicDashboard from './pages/PublicDashboard';
import RoleSelection from './pages/RoleSelection';

function App() {
    return (
        <AuthProvider>
            <Router>
                <div className="app-container">
                    <Navbar />
                    <main>
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/login" element={<Login />} />
                            <Route path="/role-selection" element={<RoleSelection />} />
                            <Route path="/public-dashboard" element={<PublicDashboard />} />
                            <Route path="/report-issue" element={<ReportIssue />} />
                            <Route path="/ngo-dashboard" element={<NGODashboard />} />
                            <Route path="/register-ngo" element={<RegisterNGO />} />
                            <Route path="*" element={<Navigate to="/" replace />} />
                        </Routes>
                    </main>
                    <Footer />
                </div>
            </Router>
        </AuthProvider>
    );
}

export default App;
