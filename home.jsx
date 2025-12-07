import React from 'react';

const Home = ({ scrollToSection }) => {
  return (
    <section className="hero" id="home">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">Find Your Path to Mental Wellness</h1>
          <p className="hero-subtitle">
            Professional therapy and counseling services in a safe, 
            confidential, and compassionate environment. Begin your 
            journey to wellness today with our licensed therapists.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary" onClick={() => scrollToSection('contact')}>
              Get Started Today
            </button>
            <button className="btn-secondary" onClick={() => scrollToSection('services')}>
              Our Services
            </button>
          </div>
          
          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">500+</div>
              <div className="stat-label">Clients Helped</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">15+</div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">98%</div>
              <div className="stat-label">Satisfaction Rate</div>
            </div>
          </div>
        </div>
        
        <div className="hero-image">
          <div className="therapy-illustration">
            <div className="mind-circle">🧠</div>
            <div className="peace-symbol">☮️</div>
            <div className="heart-symbol">💖</div>
            <div className="calm-wave"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;