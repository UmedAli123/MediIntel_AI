import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Search, Info, Clock, AlertTriangle } from 'lucide-react';

const Home = () => {
  const [symptoms, setSymptoms] = useState('');
  const [severity, setSeverity] = useState('');
  const [duration, setDuration] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleDiagnose = async () => {
    if (!symptoms.trim()) {
      setError('Please type your symptoms first.');
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post('http://localhost:5001/api/diagnosis/diagnose', {
        symptoms,
        severity: severity ? parseInt(severity) : null,
        duration: parseInt(duration)
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      navigate('/results', { state: { result: res.data } });
    } catch (err) {
      if (err.response?.status === 401) {
        setError('Your session has expired. Please log out and log in again.');
      } else {
        setError(err.response?.data?.message || 'Diagnosis failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div style={{textAlign: 'center', margin: '4rem 0'}}>
        <h1 style={{fontSize: '3.5rem', marginBottom: '1rem'}}>MediIntel AI</h1>
        <p style={{color: '#94a3b8', fontSize: '1.2rem'}}>Describe how you feel in your own words.</p>
      </div>

      <div className="glass-card" style={{padding: '3rem', maxWidth: '800px', margin: '0 auto'}}>
        <div style={{marginBottom: '2rem'}}>
          <label style={{display: 'block', marginBottom: '0.8rem', fontWeight: '600'}}>Describe Symptoms</label>
          <textarea 
            className="input-field" 
            rows="4" 
            placeholder="e.g., I have been feeling a sharp headache and high fever for the last two days..."
            style={{resize: 'none', fontSize: '1.1rem'}}
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
          />
        </div>

        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem'}}>
          <div>
            <label style={{display: 'block', marginBottom: '0.8rem', fontWeight: '600'}}>
              <AlertTriangle size={16} style={{verticalAlign: 'middle', marginRight: '4px', color: '#facc15'}} />
              Severity (Optional)
            </label>
            <select 
              className="input-field" 
              value={severity}
              onChange={(e) => setSeverity(e.target.value)}
            >
              <option value="">Auto-detect</option>
              <option value="1">Low / Mild</option>
              <option value="2">Medium / Moderate</option>
              <option value="3">High / Severe</option>
            </select>
          </div>
          <div>
            <label style={{display: 'block', marginBottom: '0.8rem', fontWeight: '600'}}>
              <Clock size={16} style={{verticalAlign: 'middle', marginRight: '4px', color: '#22d3ee'}} />
              Duration (Days)
            </label>
            <input 
              type="number" 
              className="input-field" 
              min="1"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
            />
          </div>
        </div>

        {error && <p style={{color: '#f43f5e', marginBottom: '1.5rem', textAlign: 'center'}}>{error}</p>}

        <button 
          className="btn btn-primary" 
          style={{width: '100%', justifyContent: 'center', fontSize: '1.2rem', padding: '1rem'}}
          onClick={handleDiagnose}
          disabled={loading}
        >
          {loading ? 'Analyzing Symptoms...' : 'Diagnose Me'}
          <Search size={20} />
        </button>

        <div style={{marginTop: '2rem', padding: '1rem', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '12px', display: 'flex', gap: '12px'}}>
          <Info size={24} style={{color: '#6366f1', flexShrink: 0}} />
          <p style={{fontSize: '0.9rem', color: '#94a3b8'}}>
            Our AI uses NLP to extract medical information. Be as descriptive as possible for better accuracy.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
