import React from 'react';
import './Page.css';

const About = () => {

  return (
    <div className="page">
      <div className="page-content">
        <h1>About Us</h1>
        <p className="subtitle">Learn more about this application</p>
        
        <div className="card">
          <h2>Application Details</h2>
          <p>
            This is a modern Single Page Application built with React and React Router.
            It demonstrates smooth navigation, state management, and responsive design.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;

