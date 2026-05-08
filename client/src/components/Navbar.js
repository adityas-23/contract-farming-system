import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <nav style={{ background: '#28a745', padding: '1rem', color: 'white' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/dashboard" style={{ color: 'white', textDecoration: 'none', fontSize: '1.5rem' }}>🌾 Contract Farming</Link>
        <div>
          <span style={{ marginRight: '1rem' }}>Hi, {user.name} ({user.role})</span>
          <button onClick={handleLogout} className="btn" style={{ background: '#dc3545' }}>Logout</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

