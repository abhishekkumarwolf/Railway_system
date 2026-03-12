import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Package, Train, CheckCircle, AlertCircle, TrendingUp, Activity } from 'lucide-react';
import { dashboardAPI } from '../services/api';
import './Dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState({
    total_rakes: 0,
    available_rakes: 0,
    allocated_rakes: 0,
    total_trains: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchStats = async () => {
    try {
      const response = await dashboardAPI.getStats();
      setStats(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching stats:', error);
      // Use demo data if API fails
      setStats({
        total_rakes: 45,
        available_rakes: 28,
        allocated_rakes: 17,
        total_trains: 12
      });
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total Rakes',
      value: stats.total_rakes,
      icon: Package,
      color: '#FF9933',
      gradient: 'linear-gradient(135deg, #FF9933 0%, #FF7700 100%)',
      bgPattern: 'saffron'
    },
    {
      title: 'Available Rakes',
      value: stats.available_rakes,
      icon: CheckCircle,
      color: '#138808',
      gradient: 'linear-gradient(135deg, #138808 0%, #0D5E06 100%)',
      bgPattern: 'green'
    },
    {
      title: 'Allocated Rakes',
      value: stats.allocated_rakes,
      icon: Activity,
      color: '#000080',
      gradient: 'linear-gradient(135deg, #000080 0%, #000050 100%)',
      bgPattern: 'navy'
    },
    {
      title: 'Total Trains',
      value: stats.total_trains,
      icon: Train,
      color: '#2563eb',
      gradient: 'linear-gradient(135deg, #2563eb 0%, #1e40af 100%)',
      bgPattern: 'blue'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100
      }
    }
  };

  return (
    <div className="dashboard-wrapper">
      {/* Professional Background with Indian Railway Heritage */}
      <div className="dashboard-bg">
        {/* Railway tracks with cultural elements */}
        <div className="heritage-layer">
          <div className="track-pattern"></div>
          <div className="track-pattern track-2"></div>
        </div>
        
        {/* Indian monuments silhouettes */}
        <div className="monuments-layer">
          <div className="monument taj-mahal"></div>
          <div className="monument gateway"></div>
          <div className="monument lotus-temple"></div>
        </div>

        {/* Moving train with Indian flag colors */}
        <motion.div 
          className="heritage-train"
          animate={{
            x: ['-10%', '110%'],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'linear'
          }}
        >
          <div className="train-engine">🚂</div>
          <div className="train-coaches">
            <span className="coach saffron"></span>
            <span className="coach white"></span>
            <span className="coach green"></span>
          </div>
        </motion.div>

        {/* Ashoka Chakra - subtle */}
        <div className="ashoka-chakra-bg">
          <div className="chakra-center"></div>
          {[...Array(24)].map((_, i) => (
            <div 
              key={i} 
              className="chakra-spoke" 
              style={{ transform: `rotate(${i * 15}deg)` }}
            ></div>
          ))}
        </div>

        {/* Cultural patterns */}
        <div className="cultural-patterns">
          <div className="pattern rangoli"></div>
          <div className="pattern mandala"></div>
          <div className="pattern paisley"></div>
        </div>

        {/* Floating cultural elements */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="floating-element"
            animate={{
              y: [0, -20, 0],
              opacity: [0.1, 0.2, 0.1]
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          >
            {['🏛️', '🕉️', '🪔', '🌺'][Math.floor(Math.random() * 4)]}
          </motion.div>
        ))}
      </div>

      <div className="container dashboard-content">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="dashboard-header"
        >
          <div>
            <h1 className="page-title">
              <span className="title-icon">🇮🇳</span>
              Railway Rake Optimization System
            </h1>
            <p className="page-subtitle">
              <span className="hindi-text">भारतीय रेलवे</span> • Real-time Dashboard • Live Monitoring
            </p>
          </div>
          <motion.div 
            className="live-indicator"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="live-dot"></span>
            LIVE
          </motion.div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="dashboard-grid"
        >
          {statCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: '0 20px 40px rgba(0,0,0,0.15)'
                }}
                className="stat-card-modern"
              >
                <div className="card-pattern" data-pattern={card.bgPattern}></div>
                <div className="stat-card-content">
                  <div className="stat-header">
                    <div className="stat-icon" style={{ background: card.gradient }}>
                      <Icon size={24} />
                    </div>
                    <div className="stat-trend">
                      <TrendingUp size={16} />
                    </div>
                  </div>
                  <div className="stat-body">
                    <h3 className="stat-title">{card.title}</h3>
                    <motion.p 
                      className="stat-value-modern"
                      key={card.value}
                      initial={{ scale: 1.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 200 }}
                      style={{ color: card.color }}
                    >
                      {loading ? (
                        <span className="loading-dots">...</span>
                      ) : (
                        card.value
                      )}
                    </motion.p>
                  </div>
                  <div className="stat-footer">
                    <div className="progress-bar">
                      <motion.div 
                        className="progress-fill"
                        initial={{ width: 0 }}
                        animate={{ width: '100%' }}
                        transition={{ duration: 1, delay: index * 0.2 }}
                        style={{ background: card.gradient }}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Quick Stats Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="quick-stats-banner"
        >
          <div className="banner-item">
            <span className="banner-label">Efficiency Rate</span>
            <span className="banner-value">
              {stats.total_rakes > 0 
                ? Math.round((stats.allocated_rakes / stats.total_rakes) * 100) 
                : 0}%
            </span>
          </div>
          <div className="banner-divider"></div>
          <div className="banner-item">
            <span className="banner-label">System Status</span>
            <span className="banner-value status-active">● ACTIVE</span>
          </div>
          <div className="banner-divider"></div>
          <div className="banner-item">
            <span className="banner-label">Last Updated</span>
            <span className="banner-value">{new Date().toLocaleTimeString()}</span>
          </div>
        </motion.div>

        {/* Indian Railway Heritage Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="heritage-gallery"
        >
          <div className="gallery-header">
            <h2>🚂 Indian Railway Heritage</h2>
            <p>Celebrating India's diverse railway network</p>
          </div>
          <div className="gallery-grid">
            <motion.div 
              className="gallery-card"
              whileHover={{ scale: 1.05, y: -8 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className="gallery-image" style={{ backgroundImage: "url('/image/trains/Jodhpur - Sabarmati Vande Bharat Express at Jodhpur Station 📍.jpeg')" }}>
                <div className="gallery-overlay">
                  <h3>Vande Bharat Express</h3>
                  <p>India's Pride - Semi High-Speed Train</p>
                </div>
              </div>
            </motion.div>
            <motion.div 
              className="gallery-card"
              whileHover={{ scale: 1.05, y: -8 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className="gallery-image" style={{ backgroundImage: "url('/image/trains/Morning on the #Rails.jpeg')" }}>
                <div className="gallery-overlay">
                  <h3>Morning Express</h3>
                  <p>Connecting Cities at Dawn</p>
                </div>
              </div>
            </motion.div>
            <motion.div 
              className="gallery-card"
              whileHover={{ scale: 1.05, y: -8 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className="gallery-image" style={{ backgroundImage: "url('/image/trains/train sunset view.jpeg')" }}>
                <div className="gallery-overlay">
                  <h3>Sunset Journey</h3>
                  <p>Scenic Routes Across India</p>
                </div>
              </div>
            </motion.div>
            <motion.div 
              className="gallery-card"
              whileHover={{ scale: 1.05, y: -8 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className="gallery-image" style={{ backgroundImage: "url('/image/trains/download.jpeg')" }}>
                <div className="gallery-overlay">
                  <h3>Heritage Rail</h3>
                  <p>Legacy of Indian Railways</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Cultural Monuments Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="monuments-section"
        >
          <div className="section-header">
            <h2>🏛️ Indian Heritage & Culture</h2>
            <p>Connecting the nation's cultural landmarks</p>
          </div>
          <div className="monuments-grid">
            <motion.div 
              className="monument-card"
              whileHover={{ scale: 1.03 }}
            >
              <div className="monument-image" style={{ backgroundImage: "url('/image/monuments/Taj Mahal.jpeg')" }}></div>
              <div className="monument-info">
                <h4>Taj Mahal</h4>
                <span>Agra, Uttar Pradesh</span>
              </div>
            </motion.div>
            <motion.div 
              className="monument-card"
              whileHover={{ scale: 1.03 }}
            >
              <div className="monument-image" style={{ backgroundImage: "url('/image/monuments/kashi.jpeg')" }}></div>
              <div className="monument-info">
                <h4>Kashi Vishwanath</h4>
                <span>Varanasi, Uttar Pradesh</span>
              </div>
            </motion.div>
            <motion.div 
              className="monument-card"
              whileHover={{ scale: 1.03 }}
            >
              <div className="monument-image" style={{ backgroundImage: "url('/image/states/Colours of India.jpeg')" }}></div>
              <div className="monument-info">
                <h4>Colours of India</h4>
                <span>Diverse Cultural Heritage</span>
              </div>
            </motion.div>
            <motion.div 
              className="monument-card"
              whileHover={{ scale: 1.03 }}
            >
              <div className="monument-image" style={{ backgroundImage: "url('/image/states/Vacances_.jpeg')" }}></div>
              <div className="monument-info">
                <h4>Indian Landscapes</h4>
                <span>Natural Beauty</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
