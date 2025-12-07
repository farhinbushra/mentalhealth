import React, { useState, useEffect } from 'react';

const Navbar = ({ scrollToSection }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'services', label: 'Services', icon: '💼' },
    { id: 'therapists', label: 'Therapists', icon: '👨‍⚕️' },
    { id: 'testimonials', label: 'Testimonials', icon: '⭐' },
    { id: 'contact', label: 'Contact', icon: '📞' },
  ];

  const handleNavClick = (id) => {
    scrollToSection(id);
    setIsOpen(false);
  };

  const handleEmergencyClick = () => {
    if (window.confirm('Emergency Hotline: 1-800-273-8255\nClick OK to call or copy the number.')) {
      window.open('tel:1-800-273-8255');
    }
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        {/* Logo Section */}
        <div className="logo-section" onClick={() => handleNavClick('home')}>
          <div className="logo-icon">🧠</div>
          <div className="logo-text">
            <h1>MentalHealthCare</h1>
            <p>Therapy Center</p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="nav-links-desktop">
          {navItems.map((item) => (
            <button
              key={item.id}
              className="nav-link"
              onClick={() => handleNavClick(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        {/* Call to Action Buttons */}
        <div className="nav-actions">
          <button className="emergency-btn" onClick={handleEmergencyClick}>
            <span className="emergency-icon">🚨</span>
            <span className="emergency-text">Emergency</span>
          </button>
          
          <button className="appointment-btn" onClick={() => handleNavClick('contact')}>
            <span className="btn-icon">📅</span>
            <span>Book Appointment</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            className="menu-toggle"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? '✕' : '☰'}
          </button>
        </div>

        
        </div>
      
    </nav>
  );
};

export default Navbar;