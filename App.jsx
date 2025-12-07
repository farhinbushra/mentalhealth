import React from 'react';
import './App.css';
import Navbar from './components/Layout/navbar';
import Footer from './components/Layout/footer';
import Home from './components/Home/home';
import Services from './components/Home/service';
import Therapists from './components/Home/therapists';
import Testimonials from './components/Home/testimonial';

function App() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAppointment = () => {
    alert('Appointment booking feature will be added soon!');
  };

  return (
    <div className="App">
      <Navbar scrollToSection={scrollToSection} handleAppointment={handleAppointment} />
      <Home scrollToSection={scrollToSection} />
      <Services />
      <Therapists />
      <Testimonials />
      <Footer scrollToSection={scrollToSection} />
    </div>
  );
}

export default App;