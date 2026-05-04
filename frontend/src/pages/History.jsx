import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Calendar, Activity, ChevronRight } from 'lucide-react';

const History = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:5001/api/diagnosis/history', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setHistory(res.data);
      } catch (err) {
        console.error('Failed to fetch history', err);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  if (loading) return <div className="container">Loading history...</div>;

  return (
    <div className="container">
      <h1 style={{marginBottom: '2.5rem'}}>Diagnosis History</h1>
      
      {history.length === 0 ? (
        <div className="glass-card" style={{padding: '3rem', textAlign: 'center'}}>
           <p style={{color: '#94a3b8'}}>You haven't made any diagnoses yet.</p>
        </div>
      ) : (
        <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
          {history.map((item) => (
            <div key={item.id} className="glass-card" style={{padding: '1.5rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <div style={{display: 'flex', gap: '2rem', alignItems: 'center'}}>
                <div style={{background: 'rgba(99, 102, 241, 0.1)', padding: '1rem', borderRadius: '12px', color: '#6366f1'}}>
                   <Activity size={24} />
                </div>
                <div>
                  <h3 style={{fontSize: '1.2rem', marginBottom: '0.4rem'}}>{item.disease}</h3>
                  <p style={{color: '#94a3b8', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '6px'}}>
                    <Calendar size={14} /> {item.date}
                  </p>
                </div>
              </div>
              
              <div style={{textAlign: 'right', display: 'flex', alignItems: 'center', gap: '2rem'}}>
                <div style={{color: '#94a3b8', fontSize: '0.9rem', maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap'}}>
                  Symptoms: {item.symptoms}
                </div>
                <ChevronRight size={20} style={{color: '#475569'}} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;
