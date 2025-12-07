import React from 'react';

const Services = () => {
  const services = [
    {
      id: 1,
      icon: '💬',
      title: 'Individual Therapy',
      description: 'One-on-one sessions for personal growth, anxiety, depression, and stress management.',
      features: ['Cognitive Behavioral Therapy', 'Mindfulness Techniques', 'Stress Management'],
      color: '#4a90e2'
    },
    {
      id: 2,
      icon: '👥',
      title: 'Couples Counseling',
      description: 'Improve communication, resolve conflicts, and strengthen your relationship.',
      features: ['Communication Skills', 'Conflict Resolution', 'Relationship Building'],
      color: '#6c63ff'
    },
    {
      id: 3,
      icon: '👨‍👩‍👧‍👦',
      title: 'Family Therapy',
      description: 'Heal family relationships and improve dynamics for a healthier home environment.',
      features: ['Family Counseling', 'Parenting Support', 'Communication Skills'],
      color: '#36d1dc'
    },
    {
      id: 4,
      icon: '🧘',
      title: 'Mindfulness & CBT',
      description: 'Learn evidence-based techniques for managing stress, anxiety, and negative thoughts.',
      features: ['Cognitive Behavioral Therapy', 'Mindfulness Training', 'Relaxation Techniques'],
      color: '#ff6b6b'
    },
    {
      id: 5,
      icon: '🎯',
      title: 'Trauma Therapy',
      description: 'Specialized therapy for processing and healing from traumatic experiences.',
      features: ['EMDR Therapy', 'Trauma Processing', 'Healing Techniques'],
      color: '#4cd964'
    },
    {
      id: 6,
      icon: '🎓',
      title: 'Career Counseling',
      description: 'Guidance for career decisions, workplace stress, and professional growth.',
      features: ['Career Assessment', 'Stress Management', 'Goal Setting'],
      color: '#ff9500'
    }
  ];

  return (
    <section className="services" id="services">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Our Therapeutic Services</h2>
          <p className="section-subtitle">
            Evidence-based approaches tailored to your unique needs and goals
          </p>
        </div>
        
        <div className="services-grid">
          {services.map((service) => (
            <div key={service.id} className="service-card">
              <div className="service-card-header">
                <div className="service-icon" style={{ backgroundColor: `${service.color}20` }}>
                  <span style={{ color: service.color, fontSize: '2.5rem' }}>{service.icon}</span>
                </div>
                <h3>{service.title}</h3>
              </div>
              <p className="service-description">{service.description}</p>
              <ul className="service-features">
                {service.features.map((feature, index) => (
                  <li key={index}>
                    <span className="feature-check">✓</span> {feature}
                  </li>
                ))}
              </ul>
              <button className="service-btn" style={{ borderColor: service.color, color: service.color }}>
                Learn More
              </button>
            </div>
          ))}
        </div>
        
        <div className="services-cta">
          <p>Not sure which service is right for you? <a href="#contact">Contact us</a> for a free consultation.</p>
        </div>
      </div>
    </section>
  );
};

export default Services;