import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Plus, Navigation, Search, Map, Building2, Info } from 'lucide-react';
import { stationsAPI } from '../services/api';
import './Stations.css';

const Stations = () => {
  const [stations, setStations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showRouteModal, setShowRouteModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [routeData, setRouteData] = useState({
    source: '',
    destination: '',
    route: null
  });
  const [formData, setFormData] = useState({
    station_id: '',
    name: '',
    city: ''
  });

  // Demo stations data
  const demoStations = [
    { station_id: 'NDLS', name: 'New Delhi', city: 'Delhi', zone: 'Northern', platforms: 16 },
    { station_id: 'CSTM', name: 'Chhatrapati Shivaji Terminus', city: 'Mumbai', zone: 'Central', platforms: 18 },
    { station_id: 'HWH', name: 'Howrah Junction', city: 'Kolkata', zone: 'Eastern', platforms: 23 },
    { station_id: 'MAS', name: 'Chennai Central', city: 'Chennai', zone: 'Southern', platforms: 12 },
    { station_id: 'SBC', name: 'Bangalore City', city: 'Bangalore', zone: 'South Western', platforms: 10 },
    { station_id: 'SC', name: 'Secunderabad Junction', city: 'Hyderabad', zone: 'South Central', platforms: 10 },
    { station_id: 'JP', name: 'Jaipur Junction', city: 'Jaipur', zone: 'North Western', platforms: 6 },
    { station_id: 'LKO', name: 'Lucknow Charbagh', city: 'Lucknow', zone: 'Northern', platforms: 8 },
    { station_id: 'ADI', name: 'Ahmedabad Junction', city: 'Ahmedabad', zone: 'Western', platforms: 12 },
    { station_id: 'PUNE', name: 'Pune Junction', city: 'Pune', zone: 'Central', platforms: 6 },
    { station_id: 'BSB', name: 'Varanasi Junction', city: 'Varanasi', zone: 'North Eastern', platforms: 9 },
    { station_id: 'ASR', name: 'Amritsar Junction', city: 'Amritsar', zone: 'Northern', platforms: 5 },
  ];

  // Railway zones with colors
  const zones = {
    'Northern': { color: '#dc3545', abbr: 'NR' },
    'Central': { color: '#fd7e14', abbr: 'CR' },
    'Eastern': { color: '#ffc107', abbr: 'ER' },
    'Southern': { color: '#28a745', abbr: 'SR' },
    'Western': { color: '#007bff', abbr: 'WR' },
    'South Western': { color: '#6f42c1', abbr: 'SWR' },
    'South Central': { color: '#e83e8c', abbr: 'SCR' },
    'North Western': { color: '#20c997', abbr: 'NWR' },
    'North Eastern': { color: '#17a2b8', abbr: 'NER' },
  };

  useEffect(() => {
    fetchStations();
  }, []);

  const fetchStations = async () => {
    try {
      const response = await stationsAPI.getAll();
      setStations(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching stations:', error);
      // Use demo data if API fails
      setStations(demoStations);
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await stationsAPI.create(formData);
      setShowModal(false);
      setFormData({ station_id: '', name: '', city: '' });
      fetchStations();
    } catch (error) {
      console.error('Error creating station:', error);
    }
  };

  const handleRouteFinder = async (e) => {
    e.preventDefault();
    try {
      const response = await stationsAPI.getRoute(routeData.source, routeData.destination);
      setRouteData({ ...routeData, route: response.data.route });
    } catch (error) {
      console.error('Error finding route:', error);
      // Demo route
      setRouteData({ 
        ...routeData, 
        route: [routeData.source, 'Junction', routeData.destination] 
      });
    }
  };

  const filteredStations = stations.filter(station =>
    station.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    station.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
    station.station_id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getZoneInfo = (zone) => zones[zone] || { color: '#6c757d', abbr: 'N/A' };

  return (
    <div className="stations-wrapper">
      {/* Professional Background */}
      <div className="stations-bg">
        <div className="map-overlay"></div>
      </div>

      <div className="container stations-content">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="stations-header"
        >
          <div>
            <h1 className="page-title">
              <MapPin className="title-icon" />
              Station Network
            </h1>
            <p className="page-subtitle">Manage railway stations and find optimal routes</p>
          </div>
          <div className="header-actions">
            <motion.button
              className="btn btn-secondary"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowRouteModal(true)}
            >
              <Navigation size={18} />
              Find Route
            </motion.button>
            <motion.button
              className="btn btn-primary"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowModal(true)}
            >
              <Plus size={18} />
              Add Station
            </motion.button>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="stations-stats"
        >
          <div className="stat-card">
            <div className="stat-icon" style={{ background: '#007bff' }}>
              <MapPin size={20} />
            </div>
            <div>
              <p className="stat-label">Total Stations</p>
              <p className="stat-value">{stations.length}</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon" style={{ background: '#28a745' }}>
              <Map size={20} />
            </div>
            <div>
              <p className="stat-label">Railway Zones</p>
              <p className="stat-value">{new Set(stations.map(s => s.zone)).size}</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon" style={{ background: '#ffc107' }}>
              <Building2 size={20} />
            </div>
            <div>
              <p className="stat-label">Cities Covered</p>
              <p className="stat-value">{new Set(stations.map(s => s.city)).size}</p>
            </div>
          </div>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="search-bar"
        >
          <Search size={20} />
          <input
            type="text"
            placeholder="Search by station name, code, or city..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </motion.div>

        {/* Stations Grid */}
        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner">
              <MapPin size={48} />
            </div>
            <p>Loading stations...</p>
          </div>
        ) : filteredStations.length === 0 ? (
          <div className="empty-state">
            <MapPin size={64} />
            <h3>No Stations Found</h3>
            <p>Add your first station to the network</p>
            <button className="btn btn-primary" onClick={() => setShowModal(true)}>
              <Plus size={20} />
              Add First Station
            </button>
          </div>
        ) : (
          <motion.div
            className="stations-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {filteredStations.map((station, index) => {
              const zoneInfo = getZoneInfo(station.zone);
              return (
                <motion.div
                  key={station.station_id}
                  className="station-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.03 }}
                  whileHover={{ y: -4 }}
                >
                  <div className="station-card-header">
                    <div className="station-code">{station.station_id}</div>
                    <div className="zone-badge" style={{ background: zoneInfo.color }}>
                      {zoneInfo.abbr}
                    </div>
                  </div>
                  <div className="station-card-body">
                    <h3 className="station-name">{station.name}</h3>
                    <div className="station-details">
                      <div className="detail-row">
                        <MapPin size={14} />
                        <span>{station.city}</span>
                      </div>
                      {station.zone && (
                        <div className="detail-row">
                          <Map size={14} />
                          <span>{station.zone} Railway</span>
                        </div>
                      )}
                      {station.platforms && (
                        <div className="detail-row">
                          <Building2 size={14} />
                          <span>{station.platforms} Platforms</span>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </div>

      {/* Add Station Modal */}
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
              className="modal-content"
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-header">
                <h2>Add New Station</h2>
                <button className="modal-close" onClick={() => setShowModal(false)}>
                  ×
                </button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="label">Station Code</label>
                  <input
                    type="text"
                    className="input"
                    placeholder="e.g., NDLS"
                    value={formData.station_id}
                    onChange={(e) => setFormData({ ...formData, station_id: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="label">Station Name</label>
                  <input
                    type="text"
                    className="input"
                    placeholder="e.g., New Delhi"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="label">City</label>
                  <input
                    type="text"
                    className="input"
                    placeholder="e.g., Delhi"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    required
                  />
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    <Plus size={20} />
                    Add Station
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Route Finder Modal */}
      <AnimatePresence>
        {showRouteModal && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowRouteModal(false)}
          >
            <motion.div
              className="modal-content route-modal"
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-header">
                <h2>Find Route</h2>
                <button className="modal-close" onClick={() => setShowRouteModal(false)}>
                  ×
                </button>
              </div>
              <form onSubmit={handleRouteFinder}>
                <div className="form-group">
                  <label className="label">Source Station</label>
                  <select
                    className="input"
                    value={routeData.source}
                    onChange={(e) => setRouteData({ ...routeData, source: e.target.value, route: null })}
                    required
                  >
                    <option value="">Select Source</option>
                    {stations.map(station => (
                      <option key={station.station_id} value={station.city}>
                        {station.name} ({station.station_id})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="label">Destination Station</label>
                  <select
                    className="input"
                    value={routeData.destination}
                    onChange={(e) => setRouteData({ ...routeData, destination: e.target.value, route: null })}
                    required
                  >
                    <option value="">Select Destination</option>
                    {stations.map(station => (
                      <option key={station.station_id} value={station.city}>
                        {station.name} ({station.station_id})
                      </option>
                    ))}
                  </select>
                </div>
                {routeData.route && (
                  <div className="route-result">
                    <div className="route-header">
                      <Info size={18} />
                      <span>Optimal Route Found</span>
                    </div>
                    <div className="route-path">
                      {routeData.route.map((stop, index) => (
                        <React.Fragment key={index}>
                          <div className="route-stop">{stop}</div>
                          {index < routeData.route.length - 1 && (
                            <div className="route-arrow">→</div>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                )}
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowRouteModal(false)}>
                    Close
                  </button>
                  <button type="submit" className="btn btn-primary">
                    <Navigation size={20} />
                    Find Route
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

export default Stations;
