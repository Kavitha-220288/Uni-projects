import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <div className="container" style={{ padding: '4rem 1.5rem', maxWidth: '1000px' }}>
      <div className="text-center" style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '3rem', color: 'var(--primary-dark)', marginBottom: '1rem' }}>Contact Us</h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>We are here to help and listen.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
        {/* Contact Info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '2rem' }}>
            <div style={{ backgroundColor: 'var(--primary-light)', padding: '1rem', borderRadius: '50%', color: 'white' }}>
              <Phone size={24} />
            </div>
            <div>
              <h3 style={{ color: 'var(--primary-dark)', marginBottom: '0.25rem' }}>Helpline (24/7)</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>1091 / +91 98765 43210</p>
            </div>
          </div>

          <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '2rem' }}>
            <div style={{ backgroundColor: 'var(--success)', padding: '1rem', borderRadius: '50%', color: 'white' }}>
              <Mail size={24} />
            </div>
            <div>
              <h3 style={{ color: 'var(--primary-dark)', marginBottom: '0.25rem' }}>Email Support</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>support@naarishakthi.org</p>
            </div>
          </div>

          <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '2rem' }}>
            <div style={{ backgroundColor: 'var(--warning)', padding: '1rem', borderRadius: '50%', color: 'white' }}>
              <MapPin size={24} />
            </div>
            <div>
              <h3 style={{ color: 'var(--primary-dark)', marginBottom: '0.25rem' }}>Headquarters</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>123 Safety Avenue, New Delhi, India</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="card" style={{ padding: '2.5rem' }}>
          <h2 style={{ color: 'var(--primary)', marginBottom: '1.5rem' }}>Send a Message</h2>
          <form onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input type="text" className="form-input" placeholder="Your name" required />
            </div>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input type="email" className="form-input" placeholder="you@example.com" required />
            </div>
            <div className="form-group">
              <label className="form-label">Subject</label>
              <input type="text" className="form-input" placeholder="How can we help?" required />
            </div>
            <div className="form-group">
              <label className="form-label">Message</label>
              <textarea className="form-textarea" placeholder="Write your message here..." required></textarea>
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              Send Message <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
