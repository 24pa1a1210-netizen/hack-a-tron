# Smart Civic Issue Reporter – NGO Connect Platform

A responsive web application connecting citizens with NGOs to solve civic issues.

## Overview
Smart Civic Issue Reporter is a civic-tech platform designed to bridge the gap between citizens reporting local issues (like pollution, sanitation, or infrastructure) and Non-Governmental Organizations (NGOs) equipped to solve them. The system acts as a neutral coordination layer, automatically matching issues to NGOs based on geographic proximity and issue category.

## Problem Statement
In many communities, civic issues go unresolved due to a lack of simple reporting tools and unclear ownership. Citizens often don't know who to contact, and NGOs struggle to identify where their help is most needed. This disconnect leads to delays and persisting problems in underserved areas.

## Tech Stack
- **Frontend**: React (Vite), Leaflet.js (OpenStreetMap), Vanilla CSS (Premium Design System)
- **Backend (Firebase)**:
  - **Authentication**: Google Sign-In with Role-based Access (Citizen/NGO)
  - **Firestore**: NoSQL Realtime Database for issues, users, and matches
  - **Storage**: Image storage for issue evidence
  - **Cloud Functions**: Serverless logic for geo-matching
  - **Hosting**: Static asset hosting

## Installation Instructions

1. **Prerequisites**: Node.js installed.
2. **Clone the repository**:
   ```bash
   git clone <repo-url>
   cd smart-civic-issue-reporter/civic
   ```
3. **Install Dependencies**:
   ```bash
   npm install
   ```
4. **Environment Setup**:
   - Create a Firebase Project.
   - Replace the config in `src/services/firebase.js` with your project keys.
5. **Run Locally**:
   ```bash
   npm run dev
   ```

## Architecture & Features

### 1. User Authentication
- Supports Google Login.
- Users select a role on first login: **Citizen** or **NGO**.

### 2. Issue Reporting (Citizen)
- Interactive map to pin locations.
- Image upload support.
- Categorization (Pollution, Infrastructure, etc.).

### 3. NGO Registration
- NGOs define their **Service Area** (Radius on map).
- Select specific categories they handle.

### 4. Automated Matching (Cloud Functions)
- When an issue is reported, the system calculates the distance to all registered NGOs.
- If the issue falls within an NGO's service radius and matches their category, a notification is created.
- Logic source: `functions/index.js`

### 5. Dashboards
- **Public Dashboard**: Read-only map of all issues for transparency.
- **NGO Dashboard**: Manage assigned issues, update status (In-Progress, Resolved).

## Deployment Steps
1. **Build**: `npm run build`
2. **Deploy to Firebase**:
   ```bash
   npm install -g firebase-tools
   firebase login
   firebase init
   firebase deploy
   ```

## Open Source Disclaimer & Ethics
This platform is open-source software provided "as is". It serves as a coordination tool and does not enforce legal obligations on any party.

- **NGO Opt-In**: Support is voluntary. NGOs self-register and choose their service areas.
- **Privacy**: Location data is used solely for matching. User contact info is minimized.
- **Neutrality**: The platform does not prioritize any political agenda; it strictly facilitates community service.

## Security Rules
See `firestore.rules` for the implemented security model ensuring data integrity and privacy.
