import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Results from './pages/Results';
import History from './pages/History';
import { Activity, History as HistoryIcon, LogOut, User } from 'lucide-react';

const App = () => {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <Router>
      <div className="app">
        <nav className="navbar">
          <Link to="/" className="logo">MediIntel AI</Link>
          <div className="nav-links">
            <Link to="/" className="nav-link">Home</Link>
            {user ? (
              <>
                <Link to="/history" className="nav-link">History</Link>
                <div className="nav-link" style={{display:'flex', alignItems:'center', gap:'8px'}}>
                   <User size={18} /> {user.username}
                </div>
                <button onClick={logout} className="nav-link" style={{background:'none', border:'none', cursor:'pointer'}}>
                  <LogOut size={18} />
                </button>
              </>
            ) : (
              <Link to="/login" className="nav-link">Login</Link>
            )}
          </div>
        </nav>

        <Routes>
          <Route path="/" element={user ? <Home /> : <Navigate to="/login" />} />
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/results" element={user ? <Results /> : <Navigate to="/login" />} />
          <Route path="/history" element={user ? <History /> : <Navigate to="/login" />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
