import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = ({ setUser }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const endpoint = isRegister ? '/api/auth/register' : '/api/auth/login';
    try {
      const res = await axios.post(`http://localhost:5001${endpoint}`, {
        username, email, password
      });
      
      if (!isRegister) {
        localStorage.setItem('token', res.data.access_token);
        localStorage.setItem('user', JSON.stringify(res.data.user));
        setUser(res.data.user);
        navigate('/');
      } else {
        setIsRegister(false);
        alert('Registration successful! Please login.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    }
  };

  return (
    <div className="container" style={{display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh'}}>
      <div className="glass-card" style={{padding: '3rem', width: '100%', maxWidth: '450px'}}>
        <h2 style={{marginBottom: '1.5rem', textAlign: 'center'}}>{isRegister ? 'Create Account' : 'Welcome Back'}</h2>
        
        {error && <div style={{color: '#f43f5e', marginBottom: '1rem', textAlign: 'center'}}>{error}</div>}
        
        <form onSubmit={handleSubmit} style={{display: 'flex', flexDirection: 'column', gap: '1.2rem'}}>
          <input 
            type="text" 
            placeholder="Username" 
            className="input-field"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          {isRegister && (
            <input 
              type="email" 
              placeholder="Email Address" 
              className="input-field"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          )}
          <input 
            type="password" 
            placeholder="Password" 
            className="input-field"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="btn btn-primary" style={{justifyContent: 'center', marginTop: '1rem'}}>
            {isRegister ? 'Sign Up' : 'Sign In'}
          </button>
        </form>
        
        <p style={{marginTop: '2rem', textAlign: 'center', color: '#94a3b8'}}>
          {isRegister ? 'Already have an account?' : "Don't have an account?"} {' '}
          <span 
            onClick={() => setIsRegister(!isRegister)} 
            style={{color: '#6366f1', cursor: 'pointer', fontWeight: '600'}}
          >
            {isRegister ? 'Sign In' : 'Sign Up'}
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
