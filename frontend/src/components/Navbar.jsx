import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Train, LayoutDashboard, Package, MapPin, Settings, Zap } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/rakes', icon: Package, label: 'Rakes' },
    { path: '/trains', icon: Train, label: 'Trains' },
    { path: '/stations', icon: MapPin, label: 'Stations' },
    { path: '/allocation', icon: Settings, label: 'Allocation' },
    { path: '/simulation', icon: Zap, label: 'Simulation' },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <motion.div 
          className="navbar-brand"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Train size={32} className="brand-icon" />
          <div>
            <h1>ROS</h1>
            <p>Railway Optimization System</p>
          </div>
        </motion.div>

        <div className="navbar-links">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link key={item.path} to={item.path}>
                <motion.div
                  className={`nav-item ${isActive ? 'active' : ''}`}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.div
                      className="active-indicator"
                      layoutId="activeIndicator"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </motion.div>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
