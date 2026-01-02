import React, { useState } from 'react';
import CustomMap from '../components/CustomMap';
import { useAuth } from '../context/AuthContext';
import { db } from '../services/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import '../styles/Forms.css';

export default function RegisterNGO() {
    const { currentUser, assignRole } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        website: '',
        categories: [],
        serviceRadius: 5 // km
    });

    const [location, setLocation] = useState(null); // Center of service area

    const categoriesOptions = [
        { value: 'pollution', label: 'Pollution' },
        { value: 'infrastructure', label: 'Infrastructure' },
        { value: 'sanitation', label: 'Sanitation' },
        { value: 'social', label: 'Social Welfare' }
    ];

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleCategoryChange = (e) => {
        const value = e.target.value;
        const current = formData.categories;
        // Simple multi-select logic (toggle)
        if (current.includes(value)) {
            setFormData({ ...formData, categories: current.filter(c => c !== value) });
        } else {
            setFormData({ ...formData, categories: [...current, value] });
        }
    }

    const handleLocationSelect = (latlng) => {
        setLocation(latlng);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!location) {
            alert("Please set your service area center on the map.");
            return;
        }
        if (formData.categories.length === 0) {
            alert("Please select at least one issue category.");
            return;
        }

        setLoading(true);
        try {
            const ngoData = {
                ...formData,
                serviceArea: {
                    center: { lat: location.lat, lng: location.lng },
                    radius: Number(formData.serviceRadius)
                },
                email: currentUser.email,
                createdAt: new Date()
            };

            // 1. Create NGO profile
            await setDoc(doc(db, 'ngos', currentUser.uid), ngoData);

            // 2. Assign Role in Users collection
            await assignRole('ngo');

            alert("NGO Registered successfully!");
            navigate('/ngo-dashboard');
        } catch (error) {
            console.error("Error registering NGO:", error);
            alert("Registration failed.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">
            <div className="form-container">
                <h2 className="form-title">NGO Registration</h2>
                <p style={{ textAlign: 'center', color: 'hsl(var(--text-muted))', marginBottom: '2rem' }}>
                    Register your organization to receive alerts for civic issues in your area.
                </p>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Organization Name</label>
                        <input
                            type="text"
                            name="name"
                            className="form-input"
                            required
                            value={formData.name}
                            onChange={handleInputChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Service Focus (Select all that apply)</label>
                        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                            {categoriesOptions.map(cat => (
                                <label key={cat.value} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                                    <input
                                        type="checkbox"
                                        value={cat.value}
                                        checked={formData.categories.includes(cat.value)}
                                        onChange={handleCategoryChange}
                                    />
                                    {cat.label}
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Service Area Center & Radius (km)</label>
                        <input
                            type="number"
                            name="serviceRadius"
                            className="form-input"
                            min="1" max="100"
                            value={formData.serviceRadius}
                            onChange={handleInputChange}
                            style={{ marginBottom: '1rem' }}
                        />

                        <div style={{ marginBottom: '0.5rem' }}>
                            {location ? `Center: ${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}` : 'Tap on map to set service center'}
                        </div>
                        {/* Mode 'pick-area' could be used if implemented, reusing pick-point for now with Radius visualization */}
                        <CustomMap
                            mode="pick-area"
                            onLocationSelect={handleLocationSelect}
                            selectedLocation={location}
                            serviceRadius={formData.serviceRadius}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Contact Phone</label>
                        <input
                            type="tel"
                            name="phone"
                            className="form-input"
                            value={formData.phone}
                            onChange={handleInputChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Website</label>
                        <input
                            type="url"
                            name="website"
                            className="form-input"
                            value={formData.website}
                            onChange={handleInputChange}
                        />
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
                        {loading ? 'Registering...' : 'Complete Registration'}
                    </button>
                </form>
            </div>
        </div>
    );
}
