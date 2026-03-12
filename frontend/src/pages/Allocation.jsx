import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, Train, Package, CheckCircle, XCircle, AlertCircle, RefreshCw } from 'lucide-react';
import { allocationAPI, trainsAPI, rakesAPI } from '../services/api';
import './Allocation.css';

const Allocation = () => {
  const [trains, setTrains] = useState([]);
  const [rakes, setRakes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [allocating, setAllocating] = useState(null);
  const [allocationResults, setAllocationResults] = useState([]);

  // Demo data
  const demoTrains = [
    { train_id: 'Rajdhani Express', source: 'Delhi', destination: 'Mumbai', required_rakes: 8 },
    { train_id: 'Shatabdi Express', source: 'Delhi', destination: 'Jaipur', required_rakes: 6 },
    { train_id: 'Duronto Express', source: 'Mumbai', destination: 'Kolkata', required_rakes: 10 },
    { train_id: 'Garib Rath', source: 'Chennai', destination: 'Bangalore', required_rakes: 5 },
    { train_id: 'Humsafar Express', source: 'Hyderabad', destination: 'Pune', required_rakes: 7 },
    { train_id: 'Tejas Express', source: 'Lucknow', destination: 'Varanasi', required_rakes: 4 },
  ];

  const demoRakes = [
    { rake_id: 'RAKE001', type: 'Freight', capacity: 50, status: 'available' },
    { rake_id: 'RAKE002', type: 'Passenger', capacity: 72, status: 'available' },
    { rake_id: 'RAKE003', type: 'Express', capacity: 80, status: 'available' },
    { rake_id: 'RAKE004', type: 'Goods', capacity: 45, status: 'available' },
    { rake_id: 'RAKE005', type: 'Freight', capacity: 55, status: 'available' },
    { rake_id: 'RAKE006', type: 'Passenger', capacity: 70, status: 'available' },
    { rake_id: 'RAKE007', type: 'Express', capacity: 85, status: 'available' },
    { rake_id: 'RAKE008', type: 'Goods', capacity: 48, status: 'available' },
    { rake_id: 'RAKE009', type: 'Freight', capacity: 52, status: 'available' },
    { rake_id: 'RAKE010', type: 'Passenger', capacity: 75, status: 'available' },
  ];

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [trainsRes, rakesRes] = await Promise.all([
        trainsAPI.getAll(),
        rakesAPI.getAll()
      ]);
      setTrains(trainsRes.data);
      setRakes(rakesRes.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      // Use demo data
      setTrains(demoTrains);
      setRakes(demoRakes);
      setLoading(false);
    }
  };

  const handleAllocate = async (trainId) => {
    setAllocating(trainId);
    try {
      const response = await allocationAPI.allocate(trainId);
      setAllocationResults(prev => [{
        trainId,
        success: response.data.allocated,
        message: response.data.message || 'Allocation successful',
        rakes: response.data.rakes_assigned || [],
        timestamp: new Date().toLocaleTimeString()
      }, ...prev]);
      // Refresh data
      fetchData();
    } catch (error) {
      console.error('Error allocating:', error);
      // Demo allocation
      const train = trains.find(t => t.train_id === trainId);
      const availableRakes = rakes.filter(r => r.status === 'available');
      const success = availableRakes.length >= train.required_rakes;
      
      setAllocationResults(prev => [{
        trainId,
        success,
        message: success ? 'Rakes allocated successfully' : 'Not enough rakes available',
        rakes: success ? availableRakes.slice(0, train.required_rakes).map(r => r.rake_id) : [],
        timestamp: new Date().toLocaleTimeString()
      }, ...prev]);
    }
    setAllocating(null);
  };

  const availableRakesCount = rakes.filter(r => r.status === 'available').length;
  const allocatedRakesCount = rakes.filter(r => r.status === 'allocated').length;
  const successfulAllocations = allocationResults.filter(r => r.success).length;

  return (
    <div className="allocation-wrapper">
      {/* Professional Background */}
      <div className="allocation-bg">
        <div className="grid-pattern"></div>
      </div>

      <div className="container allocation-content">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="allocation-header"
        >
          <div>
            <h1 className="page-title">
              <Settings className="title-icon" />
              Rake Allocation System
            </h1>
            <p className="page-subtitle">Efficiently allocate rakes to trains based on requirements</p>
          </div>
          <motion.button
            className="btn btn-secondary"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={fetchData}
          >
            <RefreshCw size={18} />
            Refresh
          </motion.button>
        </motion.div>

        {/* Stats Dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="allocation-stats"
        >
          <div className="stat-box">
            <div className="stat-icon" style={{ background: '#28a745' }}>
              <CheckCircle size={24} />
            </div>
            <div className="stat-info">
              <p className="stat-label">Available Rakes</p>
              <p className="stat-number">{availableRakesCount}</p>
            </div>
          </div>
          <div className="stat-box">
            <div className="stat-icon" style={{ background: '#ffc107' }}>
              <Package size={24} />
            </div>
            <div className="stat-info">
              <p className="stat-label">Allocated Rakes</p>
              <p className="stat-number">{allocatedRakesCount}</p>
            </div>
          </div>
          <div className="stat-box">
            <div className="stat-icon" style={{ background: '#007bff' }}>
              <Train size={24} />
            </div>
            <div className="stat-info">
              <p className="stat-label">Pending Trains</p>
              <p className="stat-number">{trains.length}</p>
            </div>
          </div>
          <div className="stat-box">
            <div className="stat-icon" style={{ background: '#17a2b8' }}>
              <Settings size={24} />
            </div>
            <div className="stat-info">
              <p className="stat-label">Successful Allocations</p>
              <p className="stat-number">{successfulAllocations}</p>
            </div>
          </div>
        </motion.div>

        <div className="allocation-layout">
          {/* Trains List */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="trains-section"
          >
            <div className="section-header">
              <h2>Trains Requiring Allocation</h2>
              <span className="count-badge">{trains.length}</span>
            </div>
            {loading ? (
              <div className="loading-state">
                <div className="spinner"></div>
                <p>Loading trains...</p>
              </div>
            ) : trains.length === 0 ? (
              <div className="empty-state-small">
                <Train size={48} />
                <p>No trains pending allocation</p>
              </div>
            ) : (
              <div className="trains-list">
                {trains.map((train, index) => (
                  <motion.div
                    key={train.train_id}
                    className="train-item"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <div className="train-item-header">
                      <div className="train-icon">
                        <Train size={20} />
                      </div>
                      <div className="train-info">
                        <h4>{train.train_id}</h4>
                        <p>{train.source} → {train.destination}</p>
                      </div>
                    </div>
                    <div className="train-item-body">
                      <div className="requirement">
                        <Package size={16} />
                        <span>Requires {train.required_rakes} rakes</span>
                      </div>
                      <div className="availability">
                        {availableRakesCount >= train.required_rakes ? (
                          <span className="status-available">
                            <CheckCircle size={14} />
                            Available
                          </span>
                        ) : (
                          <span className="status-unavailable">
                            <XCircle size={14} />
                            Insufficient
                          </span>
                        )}
                      </div>
                    </div>
                    <button
                      className="btn btn-primary btn-allocate"
                      onClick={() => handleAllocate(train.train_id)}
                      disabled={allocating === train.train_id}
                    >
                      {allocating === train.train_id ? (
                        <>
                          <div className="btn-spinner"></div>
                          Allocating...
                        </>
                      ) : (
                        <>
                          <Settings size={16} />
                          Allocate Rakes
                        </>
                      )}
                    </button>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Allocation Results */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="results-section"
          >
            <div className="section-header">
              <h2>Allocation Results</h2>
              <span className="count-badge">{allocationResults.length}</span>
            </div>
            {allocationResults.length === 0 ? (
              <div className="empty-state-small">
                <AlertCircle size={48} />
                <p>No allocations yet</p>
                <span>Click "Allocate Rakes" to start</span>
              </div>
            ) : (
              <div className="results-list">
                <AnimatePresence>
                  {allocationResults.map((result, index) => (
                    <motion.div
                      key={index}
                      className={`result-item ${result.success ? 'success' : 'failed'}`}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                    >
                      <div className="result-header">
                        <div className="result-icon">
                          {result.success ? (
                            <CheckCircle size={20} />
                          ) : (
                            <XCircle size={20} />
                          )}
                        </div>
                        <div className="result-info">
                          <h4>{result.trainId}</h4>
                          <span className="timestamp">{result.timestamp}</span>
                        </div>
                      </div>
                      <p className="result-message">{result.message}</p>
                      {result.rakes.length > 0 && (
                        <div className="allocated-rakes">
                          <span className="rakes-label">Allocated Rakes:</span>
                          <div className="rakes-tags">
                            {result.rakes.map(rakeId => (
                              <span key={rakeId} className="rake-tag">{rakeId}</span>
                            ))}
                          </div>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Allocation;
