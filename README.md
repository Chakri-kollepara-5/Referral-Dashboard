# Go Business - Referral Dashboard

A secure, responsive, and beautifully designed web-based referral management system built for **Go Business**. This application allows users to authenticate securely, view overview metrics, check service summaries, share referral links/codes, and browse all referrals through a searchable, sortable, and paginated table.

## Features

- **Secure Session Authentication**: Protected routing redirects unauthenticated users to `/login` and authenticated users away from `/login`. JWT tokens are saved using a `jwt_token` cookie and attached as Bearer tokens in headers.
- **Visual Design**: Premium dark-mode glassmorphic theme using custom CSS variables, harmonized color palettes, Google Fonts (Outfit & Inter), and micro-animations.
- **Real-time Metrics**: Sourced from the live Referrals API.
- **Service Summary**: Visual summary grid highlighting referrals counts and total profit.
- **Referral Sharing**: Single-click "Copy" features for Referral Link and Referral Code.
- **All Referrals Table**:
  - Live query searching by referred partner name or service name.
  - Sorting controls by date (Newest first / Oldest first).
  - Client-side pagination (10 entries per page) with numbered buttons.
- **Referral Details**: In-depth metadata display for individual referrals, accessible via table-row activation.
- **404 Handling**: Public custom Not Found page with return-to-dashboard shortcut.

## Directory Structure

```text
c:/REFERRAL-DASHBOARD/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    ├── components/
    │   └── ProtectedRoute.jsx
    ├── pages/
    │   ├── Dashboard.jsx
    │   ├── Login.jsx
    │   ├── NotFound.jsx
    │   └── ReferralDetails.jsx
    └── utils/
        └── api.js
```

## Getting Started

Follow these steps to run the application locally:

### 1. Install Dependencies
Navigate to the root directory and install npm packages:
```bash
npm install
```

### 2. Start Development Server
Run the local Vite server on port 3000:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your web browser.

### 3. Production Build
Compile optimized assets for production hosting:
```bash
npm run build
```

## Credentials for Testing
- **Email**: `admin@example.com`
- **Password**: `admin123`
