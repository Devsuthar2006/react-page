import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import './Page.css';

const Home = () => {
  const { user, updateUser } = useApp();
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      updateUser(name);
      setName('');
    }
  };

  return (
    <div className="page">
      <div className="page-content">
        <h1>Welcome Home</h1>
        <p className="subtitle">This is the home page of our Single Page Application</p>
        
        <div className="card">
          <h2>User Information</h2>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Total Visits:</strong> {user.visits}</p>
        </div>

        <div className="card">
          <h2>Update Your Name</h2>
          <form onSubmit={handleSubmit} className="form">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="input"
            />
            <button type="submit" className="button">Update</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Home;

