# Railway Rake Optimization System - Frontend

Modern React frontend for the Railway Rake Optimization System with smooth animations and clean UI.

## Tech Stack

- **React 18** - UI Library
- **Vite** - Build Tool
- **React Router** - Navigation
- **Framer Motion** - Animations
- **Axios** - API Communication
- **Lucide React** - Icons
- **Recharts** - Data Visualization

## Setup Instructions

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

The app will run on `http://localhost:3000`

### 3. Build for Production

```bash
npm run build
```

## Project Structure

```
frontend/
├── src/
│   ├── components/      # Reusable components
│   │   ├── Navbar.jsx
│   │   └── Layout.jsx
│   ├── pages/          # Page components
│   │   ├── Dashboard.jsx
│   │   ├── Rakes.jsx
│   │   ├── Trains.jsx
│   │   ├── Stations.jsx
│   │   ├── Allocation.jsx
│   │   └── Simulation.jsx
│   ├── services/       # API services
│   │   └── api.js
│   ├── styles/         # Global styles
│   │   └── global.css
│   ├── App.jsx         # Main app component
│   └── main.jsx        # Entry point
├── public/             # Static assets
├── index.html          # HTML template
├── vite.config.js      # Vite configuration
└── package.json        # Dependencies
```

## Features

- ✅ Modern, clean UI design
- ✅ Smooth animations with Framer Motion
- ✅ Responsive layout
- ✅ API integration ready
- ✅ Route-based navigation
- ✅ Reusable components

## API Configuration

Backend API URL is configured in `src/services/api.js`:
```javascript
const API_BASE_URL = 'http://localhost:8000';
```

Make sure your backend is running on port 8000.

## Next Steps

We'll build each page functionality step by step:
1. Dashboard with real-time stats
2. Rakes management (CRUD)
3. Trains management (CRUD)
4. Stations network
5. Rake allocation
6. Simulation interface
