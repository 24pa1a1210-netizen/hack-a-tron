import React, { useEffect, useRef } from 'react';
// CSS imported in main.jsx
import L from 'leaflet';

// Simplified CustomMap to avoid crash
// We removed complex icon imports that might cause issues in some environments
export default function CustomMap({
    center = [51.505, -0.09],
    zoom = 13,
    mode = 'view',
    markers = [],
    onLocationSelect,
    selectedLocation,
    serviceRadius
}) {
    const mapContainerRef = useRef(null);
    const mapInstanceRef = useRef(null);
    const markersLayerRef = useRef(null);
    const selectionLayerRef = useRef(null);

    // Initialize Map
    useEffect(() => {
        // Safety check
        if (!mapContainerRef.current) return;

        // Prevent double initialization
        if (mapInstanceRef.current) {
            mapInstanceRef.current.remove();
            mapInstanceRef.current = null;
        }

        try {
            const map = L.map(mapContainerRef.current).setView(center, zoom);

            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; OpenStreetMap contributors'
            }).addTo(map);

            markersLayerRef.current = L.layerGroup().addTo(map);
            selectionLayerRef.current = L.layerGroup().addTo(map);

            map.on('click', (e) => {
                if (mode === 'pick-point' || mode === 'pick-area') {
                    if (onLocationSelect) onLocationSelect(e.latlng);
                }
            });

            mapInstanceRef.current = map;
        } catch (err) {
            console.error("Map Initialization Error:", err);
        }

        return () => {
            if (mapInstanceRef.current) {
                mapInstanceRef.current.remove();
                mapInstanceRef.current = null;
            }
        };
    }, []); // Run once on mount

    // Update View
    useEffect(() => {
        if (!mapInstanceRef.current) return;
        try {
            if (center && center.length === 2 && !isNaN(center[0]) && !isNaN(center[1])) {
                mapInstanceRef.current.setView(center, zoom);
            }
        } catch (e) { console.warn("SetView Error", e); }
    }, [center, zoom]);

    // Update Markers
    useEffect(() => {
        if (!mapInstanceRef.current || !markersLayerRef.current) return;

        try {
            markersLayerRef.current.clearLayers();
            if (Array.isArray(markers)) {
                markers.forEach(m => {
                    if (m.lat && m.lng) {
                        // Use CircleMarker to avoid Icon issues completely
                        const marker = L.circleMarker([m.lat, m.lng], {
                            radius: 8,
                            fillColor: "#ff7800",
                            color: "#000",
                            weight: 1,
                            opacity: 1,
                            fillOpacity: 0.8
                        });

                        let popupContent = `<strong>${m.title || 'Issue'}</strong>`;
                        if (m.status) popupContent += `<br/>${m.status}`;
                        marker.bindPopup(popupContent).addTo(markersLayerRef.current);
                    }
                });
            }
        } catch (e) { console.warn("Marker Update Error", e); }
    }, [markers]);

    return (
        <div style={{ height: '400px', width: '100%', borderRadius: '12px', overflow: 'hidden', backgroundColor: '#e5e7eb' }}>
            <div ref={mapContainerRef} style={{ height: '100%', width: '100%' }} />
        </div>
    );
}
