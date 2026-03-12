import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Play, RotateCcw, TrendingUp, AlertTriangle, CheckCircle, XCircle, BarChart3 } from 'lucide-react';
import { simulationAPI, trainsAPI, rakesAPI } from '../services/api';
import './Simulation.css';

const Simulation = () => {
  const [trains, setTrains] = useState([]);
  const [rakes, setRakes] = useState([]);
  const [selectedTrain, setSelectedTrain] = useState('');
  const [availableRakes, setAvailableRakes] = useState('');
  const [simulationResult, setSimulationResult] = useState(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationHistory, setSimulationHistory] = useState([]);

  // Demo data
  const demoTrains = [
    { train_id: 'Rajdhani Express', source: 'Delhi', destination: 'Mumbai', required_rakes: 8 },
    { train_id: 'Shatabdi Express', source: 'Delhi', destination: 'Jaipur', required_rakes: 6 },
    { train_id: 'Duronto Express', source: 'Mumbai', destination: 'Kolkata', required_rakes: 10 },
    { train_id: 'Garib Rath', source: 'Chennai', destination: 'Bangalore', required_rakes: 5 },
    { train_id: 'Humsafar Express', source: 'Hyderabad', destination: 'Pune', required_rakes: 7 },
    { train_id: 'Tejas Express', source: 'Lucknow', destination: 'Varanasi', required_rakes: 4 },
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
    } catch (error) {
      console.error('Error fetching data:', error);
      setTrains(demoTrains);
      setRakes([]);
    }
  };

  const runSimulation = async (e) => {
    e.preventDefault();
    setIsSimulating(true);
    
    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 1500));

    try {
      const response = await simulationAPI.run({
        train_id: selectedTrain,
        available_rakes: parseInt(availableRakes)
      });
      
      const result = {
        success: response.data.allocation_possible,
        message: response.data.message,
        trainId: selectedTrain,
        rakesAvailable: parseInt(availableRakes),
        timestamp: new Date().toLocaleTimeString()
      };
      
      setSimulationResult(result);
      setSimulationHistory(prev => [result, ...prev.slice(0, 9)]);
    } catch (error) {
      console.error('Error running simulation:', error);
      
      // Demo simulation
      const train = trains.find(t => t.train_id === selectedTrain);
      const success = parseInt(availableRakes) >= train.required_rakes;
      
      const result = {
        success,
        message: success 
          ? `Allocation possible: ${availableRakes} rakes available for ${train.required_rakes} required`
          : `Allocation not possible: Only ${availableRakes} rakes available, ${train.required_rakes} required`,
        trainId: selectedTrain,
        rakesAvailable: parseInt(availableRakes),
        rakesRequired: train.required_rakes,
        efficiency: Math.round((Math.min(parseInt(availableRakes), train.required_rakes) / train.required_rakes) * 100),
        timestamp: new Date().toLocaleTimeString()
      };
      
      setSimulationResult(result);
      setSimulationHistory(prev => [result, ...prev.slice(0, 9)]);
    }
    
    setIsSimulating(false);
  };

  const resetSimulation = () => {
    setSelectedTrain('');
    setAvailableRakes('');
    setSimulationResult(null);
  };

  const getSuccessRate = () => {
    if (simulationHistory.length === 0) return 0;
    const successful = simulationHistory.filter(s => s.success).length;
    return Math.round((successful / simulationHistory.length) * 100);
  };

  return (
    <div className="simulation-wrapper">
      {/* Professional Background */}
      <div className="simulation-bg">
        <div className="circuit-pattern"></div>
      </div>

      <div className="container simulation-content">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="simulation-header"
        >
          <div>
            <h1 className="page-title">
              <Zap className="title-icon" />
              Allocation Simulation Lab
            </h1>
            <p className="page-subtitle">Test different allocation scenarios before actual deployment</p>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="simulation-stats"
        >
          <div className="stat-card-sim">
            <div className="stat-icon-sim" style={{ background: '#17a2b8' }}>
              <BarChart3 size={20} />
            </div>
            <div>
              <p className="stat-label-sim">Total Simulations</p>
              <p className="stat-value-sim">{simulationHistory.length}</p>
            </div>
          </div>
          <div className="stat-card-sim">
            <div className="stat-icon-sim" style={{ background: '#28a745' }}>
              <CheckCircle size={20} />
            </div>
            <div>
              <p className="stat-label-sim">Success Rate</p>
              <p className="stat-value-sim">{getSuccessRate()}%</p>
            </div>
          </div>
          <div className="stat-card-sim">
            <div className="stat-icon-sim" style={{ background: '#ffc107' }}>
              <TrendingUp size={20} />
            </div>
            <div>
              <p className="stat-label-sim">Avg Efficiency</p>
              <p className="stat-value-sim">
                {simulationHistory.length > 0 
                  ? Math.round(simulationHistory.reduce((acc, s) => acc + (s.efficiency || 0), 0) / simulationHistory.length)
                  : 0}%
              </p>
            </div>
          </div>
        </motion.div>

        <div className="simulation-layout">
          {/* Simulation Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="simulation-panel"
          >
            <div className="panel-header">
              <h2>Configure Simulation</h2>
            </div>
            <form onSubmit={runSimulation} className="simulation-form">
              <div className="form-group">
                <label className="label">Select Train</label>
                <select
                  className="input"
                  value={selectedTrain}
                  onChange={(e) => setSelectedTrain(e.target.value)}
                  required
                >
                  <option value="">Choose a train...</option>
                  {trains.map(train => (
                    <option key={train.train_id} value={train.train_id}>
                      {train.train_id} ({train.source} → {train.destination})
                    </option>
                  ))}
                </select>
                {selectedTrain && (
                  <div className="train-details">
                    <span className="detail-badge">
                      Required: {trains.find(t => t.train_id === selectedTrain)?.required_rakes} rakes
                    </span>
                  </div>
                )}
              </div>

              <div className="form-group">
                <label className="label">Available Rakes (Scenario)</label>
                <input
                  type="number"
                  className="input"
                  placeholder="Enter number of available rakes"
                  value={availableRakes}
                  onChange={(e) => setAvailableRakes(e.target.value)}
                  required
                  min="0"
                  max="50"
                />
                <div className="input-hint">
                  <AlertTriangle size={14} />
                  <span>Test with different rake counts to see allocation feasibility</span>
                </div>
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={resetSimulation}
                  disabled={isSimulating}
                >
                  <RotateCcw size={18} />
                  Reset
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={isSimulating}
                >
                  {isSimulating ? (
                    <>
                      <div className="btn-spinner"></div>
                      Simulating...
                    </>
                  ) : (
                    <>
                      <Play size={18} />
                      Run Simulation
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Current Result */}
            <AnimatePresence>
              {simulationResult && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className={`simulation-result ${simulationResult.success ? 'success' : 'failure'}`}
                >
                  <div className="result-icon-large">
                    {simulationResult.success ? (
                      <CheckCircle size={48} />
                    ) : (
                      <XCircle size={48} />
                    )}
                  </div>
                  <h3>{simulationResult.success ? 'Allocation Possible' : 'Allocation Not Possible'}</h3>
                  <p className="result-message">{simulationResult.message}</p>
                  <div className="result-metrics">
                    <div className="metric">
                      <span className="metric-label">Available</span>
                      <span className="metric-value">{simulationResult.rakesAvailable}</span>
                    </div>
                    {simulationResult.rakesRequired && (
                      <>
                        <div className="metric">
                          <span className="metric-label">Required</span>
                          <span className="metric-value">{simulationResult.rakesRequired}</span>
                        </div>
                        <div className="metric">
                          <span className="metric-label">Efficiency</span>
                          <span className="metric-value">{simulationResult.efficiency}%</span>
                        </div>
                      </>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Simulation History */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="history-panel"
          >
            <div className="panel-header">
              <h2>Simulation History</h2>
              <span className="history-count">{simulationHistory.length} runs</span>
            </div>
            {simulationHistory.length === 0 ? (
              <div className="empty-history">
                <Zap size={48} />
                <p>No simulations yet</p>
                <span>Run your first simulation to see results here</span>
              </div>
            ) : (
              <div className="history-list">
                {simulationHistory.map((sim, index) => (
                  <motion.div
                    key={index}
                    className={`history-item ${sim.success ? 'success' : 'failure'}`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <div className="history-header">
                      <div className="history-icon">
                        {sim.success ? <CheckCircle size={16} /> : <XCircle size={16} />}
                      </div>
                      <div className="history-info">
                        <h4>{sim.trainId}</h4>
                        <span className="history-time">{sim.timestamp}</span>
                      </div>
                    </div>
                    <div className="history-details">
                      <div className="history-metric">
                        <span>Available:</span>
                        <strong>{sim.rakesAvailable}</strong>
                      </div>
                      {sim.rakesRequired && (
                        <>
                          <div className="history-metric">
                            <span>Required:</span>
                            <strong>{sim.rakesRequired}</strong>
                          </div>
                          <div className="history-metric">
                            <span>Efficiency:</span>
                            <strong>{sim.efficiency}%</strong>
                          </div>
                        </>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Simulation;
