import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, Plus, Edit, CheckCircle, XCircle, Search, Filter } from 'lucide-react';
import { rakesAPI } from '../services/api';
import './Rakes.css';

const Rakes = () => {
  // Demo data for demonstration
  const demoRakes = [
    { rake_id: 'RAKE001', type: 'Freight', capacity: 50, status: 'available' },
    { rake_id: 'RAKE002', type: 'Passenger', capacity: 72, status: 'allocated' },
    { rake_id: 'RAKE003', type: 'Express', capacity: 80, status: 'available' },
    { rake_id: 'RAKE004', type: 'Goods', capacity: 45, status: 'available' },
    { rake_id: 'RAKE005', type: 'Freight', capacity: 55, status: 'allocated' },
    { rake_id: 'RAKE006', type: 'Passenger', capacity: 70, status: 'available' },
    { rake_id: 'RAKE007', type: 'Express', capacity: 85, status: 'allocated' },
    { rake_id: 'RAKE008', type: 'Goods', capacity: 48, status: 'available' },
    { rake_id: 'RAKE009', type: 'Freight', capacity: 52, status: 'available' },
    { rake_id: 'RAKE010', type: 'Passenger', capacity: 75, status: 'allocated' },
    { rake_id: 'RAKE011', type: 'Express', capacity: 82, status: 'available' },
    { rake_id: 'RAKE012', type: 'Goods', capacity: 46, status: 'available' },
  ];

  const [rakes, setRakes] = useState(demoRakes);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [formData, setFormData] = useState({
    rake_id: '',
    type: '',
    capacity: ''
  });

  useEffect(() => {
    fetchRakes();
  }, []);

  const fetchRakes = async () => {
    try {
      const response = await rakesAPI.getAll();
      setRakes(response.data);
    } catch (error) {
      console.log('Using demo data');
      setRakes(demoRakes);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await rakesAPI.create({
        rake_id: formData.rake_id,
        type: formData.type,
        capacity: parseInt(formData.capacity)
      });
      setShowModal(false);
      setFormData({ rake_id: '', type: '', capacity: '' });
      fetchRakes();
    } catch (error) {
      console.error('Error creating rake:', error);
      const newRake = {
        rake_id: formData.rake_id,
        type: formData.type,
        capacity: parseInt(formData.capacity),
        status: 'available'
      };
      setRakes([...rakes, newRake]);
      setShowModal(false);
      setFormData({ rake_id: '', type: '', capacity: '' });
    }
  };

  const handleStatusUpdate = async (rakeId, newStatus) => {
    try {
      await rakesAPI.updateStatus(rakeId, newStatus);
      fetchRakes();
    } catch (error) {
      console.error('Error updating status:', error);
      setRakes(rakes.map(r => 
        r.rake_id === rakeId ? { ...r, status: newStatus } : r
      ));
    }
  };

  const filteredRakes = rakes.filter(rake => {
    const matchesSearch = rake.rake_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         rake.type.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || rake.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: rakes.length,
    available: rakes.filter(r => r.status === 'available').length,
    allocated: rakes.filter(r => r.status === 'allocated').length
  };

  return (
    <div className="rakes-wrapper">
      <div className="rakes-bg">
        <div className="wagon-animation">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="wagon"
              animate={{ x: ['-100%', '100vw'] }}
              transition={{
                duration: 15,
                repeat: Infinity,
                delay: i * 3,
                ease: 'linear'
              }}
            >
              🚃
            </motion.div>
          ))}
        </div>
      </div>

      <div className="container rakes-content">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rakes-header"
        >
          <div>
            <h1 className="page-title">
              <Package className="title-icon" />
              Rakes Management
            </h1>
            <p className="page-subtitle">Manage railway rakes inventory and status</p>
          </div>
          <motion.button
            className="btn btn-primary add-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowModal(true)}
          >
            <Plus size={20} />
            Add New Rake
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rakes-stats"
        >
          <div className="stat-mini" style={{ borderColor: '#2563eb' }}>
            <div className="stat-mini-icon" style={{ background: 'linear-gradient(135deg, #2563eb, #1e40af)' }}>
              <Package size={20} />
            </div>
            <div>
              <p className="stat-mini-label">Total Rakes</p>
              <p className="stat-mini-value">{stats.total}</p>
            </div>
          </div>
          <div className="stat-mini" style={{ borderColor: '#10b981' }}>
            <div className="stat-mini-icon" style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}>
              <CheckCircle size={20} />
            </div>
            <div>
              <p className="stat-mini-label">Available</p>
              <p className="stat-mini-value">{stats.available}</p>
            </div>
          </div>
          <div className="stat-mini" style={{ borderColor: '#f59e0b' }}>
            <div className="stat-mini-icon" style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)' }}>
              <XCircle size={20} />
            </div>
            <div>
              <p className="stat-mini-label">Allocated</p>
              <p className="stat-mini-value">{stats.allocated}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="search-filter-bar"
        >
          <div className="search-box">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search by Rake ID or Type..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="filter-box">
            <Filter size={20} />
            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
              <option value="all">All Status</option>
              <option value="available">Available</option>
              <option value="allocated">Allocated</option>
            </select>
          </div>
        </motion.div>

        {loading ? (
          <div className="loading-container">
            <motion.div
              className="loading-spinner"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            >
              🚃
            </motion.div>
            <p>Loading rakes...</p>
          </div>
        ) : filteredRakes.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="empty-state"
          >
            <Package size={64} />
            <h3>No Rakes Found</h3>
            <p>Start by adding your first rake to the system</p>
            <button className="btn btn-primary" onClick={() => setShowModal(true)}>
              <Plus size={20} />
              Add First Rake
            </button>
          </motion.div>
        ) : (
          <motion.div
            className="rakes-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <AnimatePresence>
              {filteredRakes.map((rake, index) => (
                <motion.div
                  key={rake.rake_id}
                  className="rake-card"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ y: -8, boxShadow: '0 12px 24px rgba(0,0,0,0.15)' }}
                >
                  <div className="rake-card-header">
                    <div className="rake-icon">🚃</div>
                    <span className={`status-badge status-${rake.status}`}>
                      {rake.status === 'available' ? (
                        <CheckCircle size={14} />
                      ) : (
                        <XCircle size={14} />
                      )}
                      {rake.status}
                    </span>
                  </div>
                  <div className="rake-card-body">
                    <h3 className="rake-id">{rake.rake_id}</h3>
                    <div className="rake-details">
                      <div className="detail-item">
                        <span className="detail-label">Type</span>
                        <span className="detail-value">{rake.type}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Capacity</span>
                        <span className="detail-value">{rake.capacity} tons</span>
                      </div>
                    </div>
                  </div>
                  <div className="rake-card-footer">
                    <motion.button
                      className="btn-icon"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleStatusUpdate(
                        rake.rake_id,
                        rake.status === 'available' ? 'allocated' : 'available'
                      )}
                      title="Toggle Status"
                    >
                      <Edit size={16} />
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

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
                <h2>Add New Rake</h2>
                <button className="modal-close" onClick={() => setShowModal(false)}>
                  ×
                </button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="label">Rake ID</label>
                  <input
                    type="text"
                    className="input"
                    placeholder="e.g., RAKE001"
                    value={formData.rake_id}
                    onChange={(e) => setFormData({ ...formData, rake_id: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="label">Type</label>
                  <select
                    className="input"
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    required
                  >
                    <option value="">Select Type</option>
                    <option value="Freight">Freight</option>
                    <option value="Passenger">Passenger</option>
                    <option value="Express">Express</option>
                    <option value="Goods">Goods</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="label">Capacity (tons)</label>
                  <input
                    type="number"
                    className="input"
                    placeholder="e.g., 50"
                    value={formData.capacity}
                    onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                    required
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
                    Add Rake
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

export default Rakes;
