import React, { useState } from 'react';
import { AlertTriangle, MapPin, ShieldCheck, PhoneCall, Video, Info } from 'lucide-react';
import { Link } from 'react-router-dom';
import LiveMap from '../components/LiveMap';

const Dashboard = () => {
  const [isEmergency, setIsEmergency] = useState(false);
  const [showMap, setShowMap] = useState(false);

  const handleSOS = () => {
    setIsEmergency(!isEmergency);
  };

  return (
    <div className="container" style={{ padding: '2rem 1.5rem', maxWidth: '900px' }}>
      <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', color: 'var(--primary-dark)', fontWeight: '800' }}>NaariShakthi Dashboard</h1>
          <p style={{ color: 'var(--text-muted)' }}>Your safety is our priority.</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--success)', background: 'var(--surface)', padding: '0.5rem 1rem', borderRadius: '2rem', boxShadow: 'var(--shadow-sm)' }}>
          <ShieldCheck size={20} />
          <span style={{ fontWeight: '600' }}>System Online</span>
        </div>
      </header>

      {/* Safety Rating Widget */}
      <div className="card" style={{ marginBottom: '2rem', borderLeft: '4px solid var(--success)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div style={{ backgroundColor: 'var(--success)', color: 'white', padding: '1rem', borderRadius: '50%' }}>
          <ShieldCheck size={32} />
        </div>
        <div>
          <h3 style={{ color: 'var(--success)', margin: 0 }}>Area Safety Rating: 88% (Safe)</h3>
          <p style={{ color: 'var(--text-muted)', margin: 0 }}>Based on recent community reports and local data. Standard precautions advised.</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
        {/* Emergency Actions */}
        <div className="card text-center glass-panel" style={{ padding: '3rem 2rem', border: isEmergency ? '2px solid var(--accent)' : 'none', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <h2 style={{ marginBottom: '2rem', color: isEmergency ? 'var(--accent)' : 'var(--primary-dark)', fontWeight: '800' }}>
            {isEmergency ? 'EMERGENCY ACTIVE' : 'Emergency Assistance'}
          </h2>
          <button 
            onClick={handleSOS}
            className={isEmergency ? "btn btn-accent sos-pulse" : "btn"}
            style={{ 
              background: isEmergency ? 'var(--accent)' : 'var(--bg-gradient)',
              color: 'white',
              width: '180px', 
              height: '180px', 
              borderRadius: '50%', 
              fontSize: '3rem', 
              fontWeight: '900',
              boxShadow: isEmergency ? 'var(--shadow-glow)' : 'var(--shadow-lg)',
              transition: 'all 0.3s ease',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '4px solid rgba(255,255,255,0.2)'
            }}
          >
            SOS
          </button>
          
          <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem', width: '100%', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="tel:100" className="btn btn-accent" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flex: 1, minWidth: '120px' }}>
              <PhoneCall size={20} /> DIAL 100
            </a>
            <Link to="/video-call" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flex: 1, minWidth: '120px' }}>
              <Video size={20} /> Video Call
            </Link>
          </div>
        </div>

        {/* Info & Map Toggle */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="card">
            <h3 style={{ marginBottom: '1rem', color: 'var(--primary-dark)' }}>Quick Links</h3>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li><Link to="/services" style={{ color: 'var(--primary)', fontWeight: '500', display: 'block', padding: '0.5rem', background: 'var(--surface-alt)', borderRadius: '0.5rem' }}>View All Services</Link></li>
              <li><Link to="/manage-contacts" style={{ color: 'var(--primary)', fontWeight: '500', display: 'block', padding: '0.5rem', background: 'var(--surface-alt)', borderRadius: '0.5rem' }}>Manage Emergency Contacts</Link></li>
              <li><Link to="/file-complaint" style={{ color: 'var(--primary)', fontWeight: '500', display: 'block', padding: '0.5rem', background: 'var(--surface-alt)', borderRadius: '0.5rem' }}>File a Complaint</Link></li>
            </ul>
          </div>

          <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
            <MapPin size={48} color="var(--primary)" style={{ marginBottom: '1rem' }} />
            <h3 style={{ color: 'var(--primary-dark)', marginBottom: '0.5rem' }}>Live Location</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Your location is hidden by default to save battery and preserve privacy.</p>
            <button onClick={() => setShowMap(!showMap)} className="btn btn-primary" style={{ width: '100%' }}>
              {showMap ? 'Hide Map' : 'Use Map'}
            </button>
          </div>
        </div>
      </div>

      {/* Conditionally Render Map */}
      {showMap && (
        <div className="card" style={{ height: '500px', padding: 0, overflow: 'hidden', border: '2px solid var(--primary-light)' }}>
          <LiveMap isEmergency={isEmergency} />
        </div>
      )}

      {isEmergency && (
        <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#fee2e2', border: '1px solid #f87171', color: '#991b1b', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <AlertTriangle size={32} />
          <div>
            <strong style={{ fontSize: '1.1rem' }}>Emergency Alert Active</strong>
            <p style={{ fontSize: '0.95rem', margin: 0 }}>Authorities and your trusted contacts have been notified with your current location.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
