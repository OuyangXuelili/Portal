// src/components/HeroBanner.js
import React from 'react';
import './HeroBanner.css';

const HeroBanner = ({ backgroundImage, title, breadcrumb }) => {
  return (
    <section className="hero-banner" style={{ backgroundImage: `url(${backgroundImage})` }}>
      <div className="hero-overlay">
        <div className="hero-content">
          <div className="breadcrumb">{breadcrumb}</div>
          <h1 className="hero-title">{title}</h1>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
