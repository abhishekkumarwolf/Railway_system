import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Rakes from './pages/Rakes';
import Trains from './pages/Trains';
import Stations from './pages/Stations';
import Allocation from './pages/Allocation';
import Simulation from './pages/Simulation';
import './styles/global.css';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/rakes" element={<Rakes />} />
          <Route path="/trains" element={<Trains />} />
          <Route path="/stations" element={<Stations />} />
          <Route path="/allocation" element={<Allocation />} />
          <Route path="/simulation" element={<Simulation />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
