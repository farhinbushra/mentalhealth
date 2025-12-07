import React, { useState, useEffect } from 'react';

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Priya Sharma',
      age: 32,
      therapy: 'Individual Therapy',
      duration: '6 months',
      quote: 'After struggling with anxiety for years, MindCare Therapy gave me the tools to manage my thoughts and find peace. My therapist was incredibly supportive.',
      rating: 5,
      beforeAfter: {
        before: 'Constant anxiety, panic attacks',
        after: 'Calm, confident, in control'
      }
    },
    {
      id: 2,
      name: 'Raj & Ananya Verma',
      age: 'Couple, 35 & 33',
      therapy: 'Couples Counseling',
      duration: '4 months',
      quote: 'Our marriage was on the brink of collapse. Through couples counseling, we learned to communicate effectively and reconnect. Thank you for saving our relationship.',
      rating: 5,
      beforeAfter: {
        before: 'Constant arguments, emotional distance',
        after: 'Strong communication, renewed intimacy'
      }
    },
    {
      id: 3,
      name: 'Amit Kumar',
      age: 28,
      therapy: 'Mindfulness & CBT',
      duration: '3 months',
      quote: 'The mindfulness techniques I learned here have transformed how I handle stress. I feel more present and less overwhelmed by daily challenges.',
      rating: 5,
      beforeAfter: {
        before: 'Work stress, insomnia, irritability',
        after: 'Better sleep, calm mind, improved focus'
      }
    },
    {
      id: 4,
      name: 'Sneha Patel',
      age: 45,
      therapy: 'Trauma Therapy',
      duration: '8 months',
      quote: 'After a traumatic event, I thought I would never feel normal again. My therapist helped me process my trauma and find healing. I\'m forever grateful.',
      rating: 5,
      beforeAfter: {
        before: 'PTSD symptoms, flashbacks, avoidance',
        after: 'Healed, moving forward, engaged in life'
      }
    },
    {
      id: 5,
      name: 'The Gupta Family',
      age: 'Family of 4',
      therapy: 'Family Therapy',
      duration: '5 months',
      quote: 'Family therapy helped us break negative patterns and create a healthier home environment. We communicate better and understand each other more.',
      rating: 5,
      beforeAfter: {
        before: 'Constant conflicts, lack of understanding',
        after: 'Harmonious home, mutual respect'
      }
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const renderStars = (rating) => {
    return '★★★★★'.slice(0, rating) + '☆☆☆☆☆'.slice(rating);
  };

  const nextTestimonial = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Client Success Stories</h2>
          <p className="section-subtitle">
            Real stories of healing, growth, and transformation
          </p>
        </div>
        
        <div className="testimonials-container">
          <div className="testimonials-nav">
            <button className="nav-btn prev-btn" onClick={prevTestimonial}>‹</button>
            <div className="testimonial-indicators">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`indicator ${index === activeIndex ? 'active' : ''}`}
                  onClick={() => setActiveIndex(index)}
                />
              ))}
            </div>
            <button className="nav-btn next-btn" onClick={nextTestimonial}>›</button>
          </div>
          
          <div className="testimonial-card active">
            {testimonials.slice(activeIndex, activeIndex + 1).map((testimonial) => (
              <div key={testimonial.id} className="testimonial-content">
                <div className="testimonial-header">
                  <div className="client-avatar">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div className="client-info">
                    <h3 className="client-name">{testimonial.name}</h3>
                    <p className="client-details">
                      {testimonial.age} • {testimonial.therapy} • {testimonial.duration}
                    </p>
                    <div className="client-rating">
                      <span className="stars">{renderStars(testimonial.rating)}</span>
                      <span className="rating-text">{testimonial.rating}/5</span>
                    </div>
                  </div>
                </div>
                
                <div className="testimonial-quote">
                  <span className="quote-icon">"</span>
                  <p>{testimonial.quote}</p>
                </div>
                
                <div className="testimonial-progress">
                  <div className="progress-item">
                    <div className="progress-label">Before Therapy</div>
                    <div className="progress-before">{testimonial.beforeAfter.before}</div>
                  </div>
                  <div className="progress-arrow">→</div>
                  <div className="progress-item">
                    <div className="progress-label">After Therapy</div>
                    <div className="progress-after">{testimonial.beforeAfter.after}</div>
                  </div>
                </div>
                
                <div className="testimonial-footer">
                  <span className="therapy-type">{testimonial.therapy}</span>
                  <span className="therapy-duration">{testimonial.duration}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="testimonials-stats">
          <div className="stat-card">
            <div className="stat-number">95%</div>
            <div className="stat-label">Client Satisfaction</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">89%</div>
            <div className="stat-label">Report Significant Improvement</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">4.9/5</div>
            <div className="stat-label">Average Therapist Rating</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;