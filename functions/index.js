/**
 * Cloud Functions for Firebase
 * 
 * To deploy:
 * 1. firebase init functions
 * 2. Paste this code into functions/index.js
 * 3. firebase deploy --only functions
 */

const functions = require("firebase-functions");
const admin = require("firebase-admin");
admin.initializeApp();

const db = admin.firestore();

// Helper to calculate distance in km using Haversine formula
function getDistanceFromLatLonInKm(lat1, lon1, lat2, lon2) {
    var R = 6371; // Radius of the earth in km
    var dLat = deg2rad(lat2 - lat1);  // deg2rad below
    var dLon = deg2rad(lon2 - lon1);
    var a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2)
        ;
    var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    var d = R * c; // Distance in km
    return d;
}

function deg2rad(deg) {
    return deg * (Math.PI / 180)
}

/**
 * Trigger: When a new issue is created in 'issues' collection
 * Action: Find matching NGOs and create notifications
 */
exports.onIssueCreated = functions.firestore
    .document('issues/{issueId}')
    .onCreate(async (snap, context) => {
        const issueData = snap.data();
        const issueId = context.params.issueId;

        // 1. Get all NGOs
        // Optimization: In real app, use GeoQueries (GeoFire) or filter by City first
        const ngosSnapshot = await db.collection('ngos').get();

        const matches = [];

        ngosSnapshot.forEach(doc => {
            const ngo = doc.data();
            const ngoId = doc.id;

            // Check 1: Category Match
            if (ngo.categories && ngo.categories.includes(issueData.category)) {

                // Check 2: Geo Match (Distance < ServiceRadius)
                if (ngo.serviceArea && ngo.serviceArea.center) {
                    const dist = getDistanceFromLatLonInKm(
                        issueData.location.lat,
                        issueData.location.lng,
                        ngo.serviceArea.center.lat,
                        ngo.serviceArea.center.lng
                    );

                    const radius = ngo.serviceArea.radius || 10; // Default 10km if missing

                    if (dist <= radius) {
                        matches.push(ngoId);
                    }
                }
            }
        });

        if (matches.length > 0) {
            // Create notifications for matched NGOs
            const batch = db.batch();

            matches.forEach(ngoId => {
                const notifRef = db.collection('notifications').doc();
                batch.set(notifRef, {
                    ngoId: ngoId,
                    issueId: issueId,
                    status: 'unread',
                    createdAt: admin.firestore.FieldValue.serverTimestamp(),
                    message: `New issue in your area: ${issueData.title}`
                });
            });

            // Update issue status to 'matched'
            const issueRef = snap.ref;
            batch.update(issueRef, { status: 'matched', matchedNgoCount: matches.length });

            await batch.commit();
            console.log(`Matched issue ${issueId} with ${matches.length} NGOs.`);
        } else {
            // No matches found
            await snap.ref.update({ status: 'unadopted' });
            console.log(`No matches found for issue ${issueId}.`);
        }
    });
