import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Services.css';

const Services = () => {
  const navigate = useNavigate();

  const handleOrder = () => {
    navigate('/order');
  };

  return (
    <div className="services-container">
      <div className="services-content">
        <h1 className="services-title">Services</h1>
        <div className="services-list">
          <div className="service-item">
            <h2 className="service-name">Web Development</h2>
            <p className="service-description">
              Professional web development services to build modern, responsive websites
            </p>
          </div>
          <div className="service-item">
            <h2 className="service-name">SEO</h2>
            <p className="service-description">
              Search Engine Optimization to improve your website's visibility and rankings
            </p>
          </div>
        </div>
        <button className="order-button" onClick={handleOrder}>
          Order
        </button>
      </div>
    </div>
  );
};

export default Services;

