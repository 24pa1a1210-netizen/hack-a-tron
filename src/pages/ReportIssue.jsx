import React, { useState } from 'react';
import CustomMap from '../components/CustomMap';
import { useAuth } from '../context/AuthContext';
import { db, storage } from '../services/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { useNavigate } from 'react-router-dom';
import '../styles/Forms.css';

export default function ReportIssue() {
    const { currentUser } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: 'pollution',
    });

    const [location, setLocation] = useState(null);
    const [imageFile, setImageFile] = useState(null);

    const categories = [
        { value: 'pollution', label: 'Pollution' },
        { value: 'infrastructure', label: 'Infrastructure (Roads, Lights)' },
        { value: 'sanitation', label: 'Sanitation' },
        { value: 'social', label: 'Social Welfare' },
        { value: 'civic', label: 'Civic Services' }
    ];

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleLocationSelect = (latlng) => {
        setLocation(latlng);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!location) {
            alert("Please select a location on the map.");
            return;
        }
        if (!currentUser) {
            alert("You must be logged in to report an issue.");
            return;
        }

        setLoading(true);
        try {
            let imageUrl = null;
            if (imageFile) {
                // Mocking storage path structure
                const storageRef = ref(storage, `issues/${Date.now()}_${imageFile.name}`);
                const snapshot = await uploadBytes(storageRef, imageFile);
                imageUrl = await getDownloadURL(snapshot.ref);
            }

            await addDoc(collection(db, 'issues'), {
                ...formData,
                location: { lat: location.lat, lng: location.lng },
                imageUrl,
                status: 'new', // new, matched, in-progress, resolved
                reporterId: currentUser.uid,
                createdAt: serverTimestamp()
            });

            // Setup cloud function (conceptual) would trigger here to find matches

            alert("Issue reported successfully!");
            navigate('/'); // Redirect to home or dashboard
        } catch (error) {
            console.error("Error reporting issue:", error);
            alert("Failed to report issue. See console for details.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">
            <div className="form-container">
                <h2 className="form-title">Report a Civic Issue</h2>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Issue Title</label>
                        <input
                            type="text"
                            name="title"
                            className="form-input"
                            placeholder="E.g., Garbage accumulation on Main St"
                            required
                            value={formData.title}
                            onChange={handleInputChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Category</label>
                        <select name="category" className="form-select" value={formData.category} onChange={handleInputChange}>
                            {categories.map(cat => (
                                <option key={cat.value} value={cat.value}>{cat.label}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Description</label>
                        <textarea
                            name="description"
                            className="form-textarea"
                            placeholder="Describe the issue in detail..."
                            required
                            value={formData.description}
                            onChange={handleInputChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Location (Tap on map)</label>
                        <div style={{ marginBottom: '0.5rem' }}>
                            {location ? `Selected: ${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}` : 'No location selected'}
                        </div>
                        <CustomMap mode="pick-point" onLocationSelect={handleLocationSelect} selectedLocation={location} />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Upload Image</label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => setImageFile(e.target.files[0])}
                            className="form-input"
                        />
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
                        {loading ? 'Submitting...' : 'Submit Report'}
                    </button>
                </form>
            </div>
        </div>
    );
}
