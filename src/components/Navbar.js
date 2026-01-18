import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  const { user, toggleTheme, theme } = useApp();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className={`navbar ${theme}`}>
      <div className="nav-container">
        <div className="nav-brand">
          <Link to="/">SPA App</Link>
        </div>
        <div className="nav-links">
          <Link to="/" className={isActive('/')}>
            Home
          </Link>
          <Link to="/about" className={isActive('/about')}>
            About
          </Link>
          <Link to="/contact" className={isActive('/contact')}>
            Contact
          </Link>
        </div>
        <div className="nav-actions">
          <span className="user-info">Welcome, {user.name}</span>
          <button onClick={toggleTheme} className="theme-toggle">
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

