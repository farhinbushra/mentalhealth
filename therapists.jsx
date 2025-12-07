import React, { useState } from 'react';

const Therapists = () => {
  const [activeTab, setActiveTab] = useState('all');

  const therapists = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      title: 'Clinical Psychologist',
      specialty: 'Anxiety & Depression',
      experience: '10+ years',
      bio: 'Specializes in anxiety disorders, depression, and trauma with a compassionate, evidence-based approach.',
      avatar: '👩‍⚕️',
      availability: 'Mon, Wed, Fri',
      tabs: ['individual', 'trauma']
    },
    {
      id: 2,
      name: 'Michael Chen',
      title: 'Marriage & Family Therapist',
      specialty: 'Relationships & Family',
      experience: '8 years',
      bio: 'Expert in relationship counseling, family dynamics, and communication skills building.',
      avatar: '👨‍⚕️',
      availability: 'Tue, Thu, Sat',
      tabs: ['couples', 'family']
    },
    {
      id: 3,
      name: 'Dr. Maria Rodriguez',
      title: 'Child Psychologist',
      specialty: 'Child & Adolescent',
      experience: '12 years',
      bio: 'Specializes in child and adolescent mental health, behavioral issues, and school counseling.',
      avatar: '👩‍⚕️',
      availability: 'Mon-Fri',
      tabs: ['family', 'individual']
    },
    {
      id: 4,
      name: 'Priya Sharma',
      title: 'Mindfulness Coach',
      specialty: 'Mindfulness & CBT',
      experience: '6 years',
      bio: 'Certified mindfulness teacher specializing in stress reduction and cognitive behavioral therapy.',
      avatar: '🧘‍♀️',
      availability: 'Tue, Thu, Sat',
      tabs: ['mindfulness']
    },
    {
      id: 5,
      name: 'David Wilson',
      title: 'Trauma Specialist',
      specialty: 'Trauma & PTSD',
      experience: '9 years',
      bio: 'EMDR certified therapist specializing in trauma processing and PTSD treatment.',
      avatar: '👨‍⚕️',
      availability: 'Mon, Wed, Fri',
      tabs: ['trauma', 'individual']
    },
    {
      id: 6,
      name: 'Aisha Patel',
      title: 'Career Counselor',
      specialty: 'Career & Workplace',
      experience: '7 years',
      bio: 'Helps clients with career transitions, workplace stress, and professional development.',
      avatar: '👩‍💼',
      availability: 'Tue, Thu',
      tabs: ['career']
    }
  ];

  const tabs = [
    { id: 'all', label: 'All Therapists' },
    { id: 'individual', label: 'Individual Therapy' },
    { id: 'couples', label: 'Couples Counseling' },
    { id: 'family', label: 'Family Therapy' },
    { id: 'trauma', label: 'Trauma Therapy' }
  ];

  const filteredTherapists = activeTab === 'all' 
    ? therapists 
    : therapists.filter(therapist => therapist.tabs.includes(activeTab));

  return (
    <section className="therapists" id="therapists">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Meet Our Therapists</h2>
          <p className="section-subtitle">
            Licensed professionals dedicated to your mental well-being
          </p>
        </div>
        
        <div className="therapists-tabs">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        
        <div className="therapists-grid">
          {filteredTherapists.map(therapist => (
            <div key={therapist.id} className="therapist-card">
              <div className="therapist-header">
                <div className="therapist-avatar">{therapist.avatar}</div>
                <div className="therapist-info">
                  <h3>{therapist.name}</h3>
                  <p className="therapist-title">{therapist.title}</p>
                </div>
              </div>
              
              <div className="therapist-specialty">
                <span className="specialty-badge">{therapist.specialty}</span>
                <span className="experience-badge">{therapist.experience} experience</span>
              </div>
              
              <p className="therapist-bio">{therapist.bio}</p>
              
              <div className="therapist-details">
                <div className="detail-item">
                  <span className="detail-label">Availability:</span>
                  <span className="detail-value">{therapist.availability}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Specializes in:</span>
                  <span className="detail-value">{therapist.tabs.join(', ')}</span>
                </div>
              </div>
              
              <button className="therapist-btn">Schedule Session</button>
            </div>
          ))}
        </div>
        
        <div className="therapists-note">
          <p>All our therapists are licensed, insured, and regularly participate in continuing education.</p>
        </div>
      </div>
    </section>
  );
};

export default Therapists;