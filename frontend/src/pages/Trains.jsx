import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Train, Plus, MapPin, ArrowRight, Search, Filter, Clock } from 'lucide-react';
import { trainsAPI, stationsAPI } from '../services/api';
import './Trains.css';

const Trains = () => {
  const [trains, setTrains] = useState([]);
  const [stations, setStations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    train_id: '',
    source: '',
    destination: '',
    required_rakes: ''
  });

  // Indian states with their cultural colors and icons
  const indianStates = [
    { name: 'Delhi', color: '#FF6B6B', emoji: '🏛️', culture: 'Heritage' },
    { name: 'Mumbai', color: '#4ECDC4', emoji: '🌊', culture: 'Coastal' },
    { name: 'Kolkata', color: '#FFE66D', emoji: '🎭', culture: 'Cultural' },
    { name: 'Chennai', color: '#95E1D3', emoji: '🏖️', culture: 'Southern' },
    { name: 'Bangalore', color: '#F38181', emoji: '🌳', culture: 'Garden City' },
    { name: 'Hyderabad', color: '#AA96DA', emoji: '💎', culture: 'Pearl City' },
    { name: 'Jaipur', color: '#FCBAD3', emoji: '🏰', culture: 'Pink City' },
    { name: 'Lucknow', color: '#A8D8EA', emoji: '🕌', culture: 'Nawabi' },
    { name: 'Ahmedabad', color: '#FDCB9E', emoji: '🎨', culture: 'Textile' },
    { name: 'Pune', color: '#C7CEEA', emoji: '📚', culture: 'Education' },
    { name: 'Varanasi', color: '#FFB6B9', emoji: '🛕', culture: 'Spiritual' },
    { name: 'Amritsar', color: '#FEC8D8', emoji: '⛩️', culture: 'Golden' },
  ];

  // Demo data for demonstration
  const demoTrains = [
    {
      train_id: 'Rajdhani Express',
      source: 'Delhi',
      destination: 'Mumbai',
      required_rakes: 8
    },
    {
      train_id: 'Shatabdi Express',
      source: 'Delhi',
      destination: 'Jaipur',
      required_rakes: 6
    },
    {
      train_id: 'Duronto Express',
      source: 'Mumbai',
      destination: 'Kolkata',
      required_rakes: 10
    },
    {
      train_id: 'Garib Rath',
      source: 'Chennai',
      destination: 'Bangalore',
      required_rakes: 5
    },
    {
      train_id: 'Humsafar Express',
      source: 'Hyderabad',
      destination: 'Pune',
      required_rakes: 7
    },
    {
      train_id: 'Tejas Express',
      source: 'Lucknow',
      destination: 'Varanasi',
      required_rakes: 4
    },
    {
      train_id: 'Vande Bharat',
      source: 'Delhi',
      destination: 'Varanasi',
      required_rakes: 8
    },
    {
      train_id: 'Golden Temple Mail',
      source: 'Amritsar',
      destination: 'Mumbai',
      required_rakes: 9
    },
    {
      train_id: 'Chennai Express',
      source: 'Chennai',
      destination: 'Mumbai',
      required_rakes: 7
    },
    {
      train_id: 'Deccan Queen',
      source: 'Mumbai',
      destination: 'Pune',
      required_rakes: 5
    },
    {
      train_id: 'Pink City Express',
      source: 'Jaipur',
      destination: 'Ahmedabad',
      required_rakes: 6
    },
    {
      train_id: 'Howrah Express',
      source: 'Kolkata',
      destination: 'Delhi',
      required_rakes: 8
    }
  ];

  useEffect(() => {
    fetchTrains();
    fetchStations();
  }, []);

  const fetchTrains = async () => {
    try {
      const response = await trainsAPI.getAll();
      setTrains(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching trains:', error);
      // Use demo data if API fails
      setTrains(demoTrains);
      setLoading(false);
    }
  };

  const fetchStations = async () => {
    try {
      const response = await stationsAPI.getAll();
      setStations(response.data);
    } catch (error) {
      console.error('Error fetching stations:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await trainsAPI.create({
        train_id: formData.train_id,
        source: formData.source,
        destination: formData.destination,
        required_rakes: parseInt(formData.required_rakes)
      });
      setShowModal(false);
      setFormData({ train_id: '', source: '', destination: '', required_rakes: '' });
      fetchTrains();
    } catch (error) {
      console.error('Error creating train:', error);
    }
  };

  const getStateInfo = (cityName) => {
    return indianStates.find(s => s.name === cityName) || 
           { name: cityName, color: '#2563eb', emoji: '🚉', culture: 'Station' };
  };

  const filteredTrains = trains.filter(train =>
    train.train_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    train.source.toLowerCase().includes(searchTerm.toLowerCase()) ||
    train.destination.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="trains-wrapper">
      {/* Professional Background with Indian Railway Images */}
      <div className="trains-bg">
        <div className="gradient-overlay"></div>
        
        {/* Indian Railway Heritage Images */}
        <div className="heritage-images">
          <motion.div 
            className="heritage-slide slide-1"
            animate={{ x: ['-100%', '100%'] }}
            transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
          >
            <div className="train-img rajdhani"></div>
            <div className="train-img shatabdi"></div>
            <div className="train-img vande-bharat"></div>
          </motion.div>
          <motion.div 
            className="heritage-slide slide-2"
            animate={{ x: ['100%', '-100%'] }}
            transition={{ duration: 55, repeat: Infinity, ease: 'linear' }}
          >
            <div className="train-img duronto"></div>
            <div className="train-img garib-rath"></div>
            <div className="train-img tejas"></div>
          </motion.div>
        </div>

        {/* Indian States Landmarks */}
        <div className="landmarks-layer">
          <div className="landmark" style={{ top: '10%', left: '10%' }}>
            <div className="landmark-icon">🏛️</div>
            <span>Delhi</span>
          </div>
          <div className="landmark" style={{ top: '15%', right: '15%' }}>
            <div className="landmark-icon">🌊</div>
            <span>Mumbai</span>
          </div>
          <div className="landmark" style={{ bottom: '20%', left: '20%' }}>
            <div className="landmark-icon">🎭</div>
            <span>Kolkata</span>
          </div>
          <div className="landmark" style={{ bottom: '15%', right: '10%' }}>
            <div className="landmark-icon">🏖️</div>
            <span>Chennai</span>
          </div>
          <div className="landmark" style={{ top: '40%', left: '5%' }}>
            <div className="landmark-icon">🏰</div>
            <span>Jaipur</span>
          </div>
          <div className="landmark" style={{ top: '50%', right: '8%' }}>
            <div className="landmark-icon">💎</div>
            <span>Hyderabad</span>
          </div>
        </div>

        {/* Cultural Pattern Overlay */}
        <div className="cultural-overlay">
          <div className="pattern-circle" style={{ top: '20%', left: '30%' }}></div>
          <div className="pattern-circle" style={{ bottom: '25%', right: '35%' }}></div>
        </div>
      </div>

      <div className="container trains-content">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="trains-header"
        >
          <div>
            <h1 className="page-title">
              <Train className="title-icon" />
              भारतीय रेल - Trains Management
            </h1>
            <p className="page-subtitle">
              <span className="diversity-text">Unity in Diversity</span> • Connecting India's Cultural Heritage
            </p>
          </div>
          <motion.button
            className="btn btn-primary add-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowModal(true)}
          >
            <Plus size={20} />
            Add New Train
          </motion.button>
        </motion.div>

        {/* Stats Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="trains-stats-banner"
        >
          <div className="stat-item">
            <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #FF9933, #FF7700)' }}>
              <Train size={24} />
            </div>
            <div>
              <p className="stat-label">Total Trains</p>
              <p className="stat-number">{trains.length}</p>
            </div>
          </div>
          <div className="stat-item">
            <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #138808, #0D5E06)' }}>
              <MapPin size={24} />
            </div>
            <div>
              <p className="stat-label">Active Routes</p>
              <p className="stat-number">{new Set(trains.map(t => `${t.source}-${t.destination}`)).size}</p>
            </div>
          </div>
          <div className="stat-item">
            <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #000080, #000050)' }}>
              <Clock size={24} />
            </div>
            <div>
              <p className="stat-label">States Connected</p>
              <p className="stat-number">{new Set([...trains.map(t => t.source), ...trains.map(t => t.destination)]).size}</p>
            </div>
          </div>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="search-bar"
        >
          <Search size={20} />
          <input
            type="text"
            placeholder="Search trains by ID, source, or destination..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </motion.div>

        {/* Trains Grid */}
        {loading ? (
          <div className="loading-container">
            <motion.div
              className="loading-train"
              animate={{ x: [-50, 50, -50] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🚂
            </motion.div>
            <p>Loading trains...</p>
          </div>
        ) : filteredTrains.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="empty-state"
          >
            <Train size={64} />
            <h3>No Trains Found</h3>
            <p>Start connecting India by adding your first train</p>
            <button className="btn btn-primary" onClick={() => setShowModal(true)}>
              <Plus size={20} />
              Add First Train
            </button>
          </motion.div>
        ) : (
          <motion.div
            className="trains-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <AnimatePresence>
              {filteredTrains.map((train, index) => {
                const sourceInfo = getStateInfo(train.source);
                const destInfo = getStateInfo(train.destination);
                
                return (
                  <motion.div
                    key={train.train_id}
                    className="train-card"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ y: -8, boxShadow: '0 12px 24px rgba(0,0,0,0.15)' }}
                  >
                    <div className="train-card-header">
                      <div className="train-number">
                        <Train size={20} />
                        {train.train_id}
                      </div>
                      <div className="rakes-badge">
                        {train.required_rakes} Rakes
                      </div>
                    </div>

                    <div className="train-route">
                      <div 
                        className="route-station source"
                        style={{ borderColor: sourceInfo.color }}
                      >
                        <div className="station-emoji">{sourceInfo.emoji}</div>
                        <div className="station-info">
                          <h4>{train.source}</h4>
                          <span className="culture-tag" style={{ background: `${sourceInfo.color}20`, color: sourceInfo.color }}>
                            {sourceInfo.culture}
                          </span>
                        </div>
                      </div>

                      <div className="route-line">
                        <div className="route-arrow">
                          <ArrowRight size={20} />
                        </div>
                      </div>

                      <div 
                        className="route-station destination"
                        style={{ borderColor: destInfo.color }}
                      >
                        <div className="station-emoji">{destInfo.emoji}</div>
                        <div className="station-info">
                          <h4>{train.destination}</h4>
                          <span className="culture-tag" style={{ background: `${destInfo.color}20`, color: destInfo.color }}>
                            {destInfo.culture}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="train-card-footer">
                      <div className="journey-info">
                        <span>🎫 Journey across India</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Add Train Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowModal(false)}
          >
            <motion.div
              className="modal-content train-modal"
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-header">
                <h2>🚂 Add New Train</h2>
                <button className="modal-close" onClick={() => setShowModal(false)}>
                  ×
                </button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="label">Train ID</label>
                  <input
                    type="text"
                    className="input"
                    placeholder="e.g., TRAIN001 or Rajdhani Express"
                    value={formData.train_id}
                    onChange={(e) => setFormData({ ...formData, train_id: e.target.value })}
                    required
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="label">Source Station</label>
                    <select
                      className="input"
                      value={formData.source}
                      onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                      required
                    >
                      <option value="">Select Source</option>
                      {indianStates.map(state => (
                        <option key={state.name} value={state.name}>
                          {state.emoji} {state.name} - {state.culture}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="label">Destination Station</label>
                    <select
                      className="input"
                      value={formData.destination}
                      onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                      required
                    >
                      <option value="">Select Destination</option>
                      {indianStates.map(state => (
                        <option key={state.name} value={state.name}>
                          {state.emoji} {state.name} - {state.culture}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label className="label">Required Rakes</label>
                  <input
                    type="number"
                    className="input"
                    placeholder="e.g., 5"
                    value={formData.required_rakes}
                    onChange={(e) => setFormData({ ...formData, required_rakes: e.target.value })}
                    required
                    min="1"
                  />
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setShowModal(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    <Plus size={20} />
                    Add Train
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Trains;
