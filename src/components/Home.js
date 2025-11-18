import React from 'react';
import '../styling/Home.css';
 
function Home() {
  return (
    <div className="home-wrapper">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay">
          <div className="hero-content text-center">
            <h1>Your Car in Our Care</h1>
            <p className="lead">Not just service — it is a promise of reliability</p>
          </div>
        </div>
      </section>
 
      {/* Services Section */}
      <section id="services" className="services">
        <h2>Our Services</h2>
        <div className="service-grid">
          <div className="service-card">
            <h3>🛠️ General Maintenance</h3>
            <p>Routine checkups, fluid top-ups, and inspections to keep your vehicle in top shape.</p>
          </div>
          <div className="service-card">
            <h3>🛢️ Oil Change</h3>
            <p>Quick and clean oil replacement with premium-grade lubricants.</p>
          </div>
          <div className="service-card">
            <h3>🚗 Tire & Wheel Care</h3>
            <p>Alignment, rotation, and balancing for a smoother, safer ride.</p>
          </div>
          <div className="service-card">
            <h3>❄️ AC Service</h3>
            <p>Cooling system diagnostics, gas refill, and filter cleaning.</p>
          </div>
 
          {/* Added services */}
          <div className="service-card">
            <h3>🔋 Battery Replacement</h3>
            <p>Testing, terminal cleaning, and quick swaps with warranty-backed batteries.</p>
          </div>
          <div className="service-card">
            <h3>🧰 Brake Service</h3>
            <p>Pad & disc replacement, brake fluid bleed, and ABS checks.</p>
          </div>
          <div className="service-card">
            <h3>🔧 Engine Diagnostics</h3>
            <p>OBD scanning, fault code analysis, and performance optimization.</p>
          </div>
          <div className="service-card">
            <h3>🧼 Detailing</h3>
            <p>Interior vacuuming, exterior polish, and ceramic coating options.</p>
          </div>
        </div>
      </section>
 
      {/* About Section */}
      <section id="about" className="about-section">
  <div className="about-container">
    <div className="about-text">
      <h2>About Us</h2>
      <p>
        We believe car care should be <strong>effortless, honest, and right where you need it</strong>. Our mobile service model fits seamlessly into your schedule, offering expert care without the wait or confusion.
      </p>
      <p>
        <strong>Transparency</strong> is at the heart of our service. From clear pricing to straightforward diagnostics, we ensure you are never left guessing. Our technicians explain every step and recommend only what is necessary.
      </p>
      <p>
        <strong>Expertise meets convenience</strong> — whether it is a routine oil change or a complex engine diagnostic, our certified professionals bring dealership-grade service to your doorstep.
      </p>
      <p>
        We are not just servicing cars — we are building a community of confident drivers who know their vehicles are in safe hands. Because when your car is in our care, it is not just service — it is a promise of reliability.
      </p>
    </div>
    <div className="about-image">
    
    </div>
  </div>
</section>

 
      {/* --- NEW: Contact Us Section --- */}
      <section id="contact" className="contact-us">
  <h3 className="contact-title">📞 Get In Touch</h3>
  <div className="contact-container">
    <div className="contact-card">
      <p className="contact-message">
        Have a question about a specific service or need to change a booking? Reach out directly!
      </p>
      <div className="contact-details">
        <div className="contact-item">
          <span className="contact-icon">📧</span>
          <span><strong>Email:</strong> support@vehicleservice.com</span>
        </div>
        <div className="contact-item">
          <span className="contact-icon">📱</span>
          <span><strong>Phone:</strong> (555) 123-4567</span>
        </div>
        <div className="contact-item">
          <span className="contact-icon">📍</span>
          <span><strong>Address:</strong> 123 Garage Lane, Auto City, Service Hub 45678</span>
        </div>
      </div>
    </div>
  </div>
</section>

    </div>
  );
}
 
export default Home;