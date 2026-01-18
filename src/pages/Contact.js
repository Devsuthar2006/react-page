import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import './Page.css';

const Contact = () => {
  const { user } = useApp();
  const [formData, setFormData] = useState({
    name: user.name,
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: user.name, email: '', message: '' });
    }, 3000);
  };

  return (
    <div className="page">
      <div className="page-content">
        <h1>Contact Us</h1>
        <p className="subtitle">Get in touch with us</p>
        
        <div className="card">
          <h2>Send a Message</h2>
          {submitted ? (
            <div className="success-message">
              <h3>✓ Message Sent Successfully!</h3>
              <p>Thank you for contacting us. We'll get back to you soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="input"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="input"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="textarea"
                  rows="5"
                  required
                />
              </div>
              <button type="submit" className="button button-primary">
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;

