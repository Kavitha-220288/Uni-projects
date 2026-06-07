import React from 'react';
import { ShieldAlert, Users, MapPin, ArrowRight, Video, PhoneCall, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

const Landing = () => {
  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero" style={{ padding: '6rem 0', textAlign: 'center', background: 'var(--background)' }}>
        <div className="container">
          <h1 style={{ fontSize: '4rem', fontWeight: '800', color: 'var(--primary-dark)', marginBottom: '1.5rem', lineHeight: '1.2' }}>
            Empowering Women.<br />
            <span style={{ color: 'var(--primary)' }}>Ensuring Safety.</span>
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 2.5rem' }}>
            Welcome to NaariShakthi. A comprehensive platform for emergency assistance, reporting, and community support. One tap can save a life.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/register" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
              Join NaariShakthi <ArrowRight size={20} />
            </Link>
            <Link to="/services" className="btn btn-outline" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
              Explore Services
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '4rem 0', backgroundColor: 'var(--surface)' }}>
        <div className="container">
          <h2 className="text-center" style={{ fontSize: '2.5rem', marginBottom: '3rem', color: 'var(--primary-dark)' }}>Why NaariShakthi?</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {/* Feature 1 */}
            <div className="card text-center" style={{ padding: '2.5rem 1.5rem', borderTop: '4px solid var(--accent)' }}>
              <div style={{ backgroundColor: 'var(--accent-light)', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', boxShadow: 'var(--shadow-glow)' }}>
                <ShieldAlert size={32} color="white" />
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>One-Tap SOS</h3>
              <p style={{ color: 'var(--text-muted)' }}>Instantly alert your trusted contacts, nearby volunteers, and support teams with your live location.</p>
            </div>

            {/* Feature 2 */}
            <div className="card text-center" style={{ padding: '2.5rem 1.5rem', borderTop: '4px solid var(--primary)' }}>
              <div style={{ backgroundColor: 'var(--primary)', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', boxShadow: 'var(--shadow-md)' }}>
                <MapPin size={32} color="white" />
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Live Tracking</h3>
              <p style={{ color: 'var(--text-muted)' }}>Share your real-time location with your emergency network until you are safe.</p>
            </div>

            {/* Feature 3 */}
            <div className="card text-center" style={{ padding: '2.5rem 1.5rem', borderTop: '4px solid var(--success)' }}>
              <div style={{ backgroundColor: 'var(--success)', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', boxShadow: 'var(--shadow-md)' }}>
                <Video size={32} color="white" />
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Emergency Video</h3>
              <p style={{ color: 'var(--text-muted)' }}>Connect instantly via secure video call with verified responders or family members.</p>
            </div>
            
            {/* Feature 4 */}
            <div className="card text-center" style={{ padding: '2.5rem 1.5rem', borderTop: '4px solid var(--warning)' }}>
              <div style={{ backgroundColor: 'var(--warning)', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', boxShadow: 'var(--shadow-md)' }}>
                <BookOpen size={32} color="white" />
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Reporting & Aid</h3>
              <p style={{ color: 'var(--text-muted)' }}>File complaints, report illegal activities, and access family counselling services in one place.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
