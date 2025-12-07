import React, { useState } from 'react';

const Footer = ({ scrollToSection }) => {
  const [email, setEmail] = useState('');
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: 'Quick Links',
      links: [
        { id: 'home', label: 'Home' },
        { id: 'services', label: 'Our Services' },
        { id: 'therapists', label: 'Our Therapists' },
        { id: 'testimonials', label: 'Success Stories' },
        { id: 'contact', label: 'Contact Us' },
      ]
    },
    {
      title: 'Services',
      links: [
        { label: 'Individual Therapy' },
        { label: 'Couples Counseling' },
        { label: 'Family Therapy' },
        { label: 'Trauma Therapy' },
        { label: 'Mindfulness & CBT' },
      ]
    },
    {
      title: 'Resources',
      links: [
        { label: 'Blog & Articles' },
        { label: 'Self-Help Guides' },
        { label: 'Mental Health Quiz' },
        { label: 'FAQs' },
        { label: 'Support Groups' },
      ]
    }
  ];

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      alert(`Thank you for subscribing with ${email}! We'll send wellness tips to your inbox.`);
      setEmail('');
    }
  };

  const handleEmergencyClick = () => {
    if (window.confirm('Call National Suicide Prevention Lifeline?\n1-800-273-8255')) {
      window.open('tel:1-800-273-8255');
    }
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Main Footer Content */}
        <div className="footer-main">
          {/* Brand Section */}
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="logo-icon">🧠</span>
              <div className="logo-text">
                <h2>MentalHealth Care</h2>
                <p className="tagline">Healing Minds, Transforming Lives</p>
              </div>
            </div>
            
            <p className="brand-description">
              Professional psychological counseling and therapy services 
              provided by licensed therapists in a safe, confidential environment.
            </p>
            
            <div className="contact-info">
              <div className="contact-item">
                <span className="contact-icon">📞</span>
                <div>
                  <p className="contact-label">Call Us</p>
                  <p className="contact-value">(555) 123-4567</p>
                </div>
              </div>
              
              <div className="contact-item">
                <span className="contact-icon">✉️</span>
                <div>
                  <p className="contact-label">Email Us</p>
                  <p className="contact-value">contact@mindcare.com</p>
                </div>
              </div>
              
              <div className="contact-item">
                <span className="contact-icon">📍</span>
                <div>
                  <p className="contact-label">Visit Us</p>
                  <p className="contact-value">123 Therapy Street, City</p>
                </div>
              </div>
            </div>
          </div>

          {/* Links Sections */}
          <div className="footer-links-grid">
            {footerLinks.map((section, index) => (
              <div key={index} className="footer-section">
                <h3 className="section-title">{section.title}</h3>
                <ul className="section-links">
                  {section.links.map((link, idx) => (
                    <li key={idx}>
                      <button 
                        onClick={() => link.id ? scrollToSection(link.id) : null}
                        className="footer-link"
                      >
                        {link.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Newsletter Section */}
            <div className="footer-section newsletter">
              <h3 className="section-title">Stay Updated</h3>
              <p className="newsletter-desc">
                Subscribe to our newsletter for mental wellness tips and updates.
              </p>
              
              <form className="newsletter-form" onSubmit={handleSubscribe}>
                <div className="input-group">
                  <input
                    type="email"
                    placeholder="Your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <button type="submit" className="subscribe-btn">
                    Subscribe
                  </button>
                </div>
                <p className="privacy-note">
                  We respect your privacy. Unsubscribe at any time.
                </p>
              </form>

              {/* Social Media */}
              <div className="social-media">
                <p className="social-title">Follow Us</p>
                <div className="social-icons">
                  {['📘', '🐦', '📷', '💼', '▶️'].map((icon, idx) => (
                    <button key={idx} className="social-icon">
                      {icon}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Emergency Banner */}
        <div className="emergency-banner" onClick={handleEmergencyClick}>
          <div className="emergency-content">
            <span className="emergency-icon">🚨</span>
            <div className="emergency-text">
              <strong>24/7 Crisis Support Available</strong>
              <p>National Suicide Prevention Lifeline: <strong>1-800-273-8255</strong></p>
            </div>
            <button className="emergency-call-btn">Call Now</button>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="bottom-content">
            <p className="copyright">
              © {currentYear} MentalHealth Care.Professional Psychological Services & Therapy Center. All rights reserved.
            </p>
            
            <div className="legal-links">
              <button>Privacy Policy</button>
              <button>Terms of Service</button>
              <button>Cookie Policy</button>
              <button>Accessibility</button>
            </div>
            
            <div className="accreditations">
              <span className="accreditation">🏥 Licensed & Certified</span>
              <span className="accreditation">🔒 HIPAA Compliant</span>
              <span className="accreditation">⭐ 4.9/5 Rating</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;