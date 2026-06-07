import React, { useState } from 'react';
import { AlertCircle, MapPin, CheckCircle, Navigation } from 'lucide-react';

const VolunteerDashboard = () => {
  const [alerts, setAlerts] = useState([
    { id: 1, name: 'Anonymous User', distance: '0.8 km', time: 'Just now', status: 'pending' },
    { id: 2, name: 'Sarah J.', distance: '2.1 km', time: '5 mins ago', status: 'resolved' }
  ]);

  const acceptAlert = (id) => {
    setAlerts(alerts.map(alert => 
      alert.id === id ? { ...alert, status: 'accepted' } : alert
    ));
  };

  return (
    <div className="container" style={{ padding: '2rem 1.5rem' }}>
      <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '2rem', color: 'var(--primary-dark)' }}>Responder Dashboard</h1>
          <p style={{ color: 'var(--text-muted)' }}>You are on duty. Ready to assist.</p>
        </div>
        <div style={{ padding: '0.5rem 1rem', backgroundColor: '#dcfce7', color: '#166534', borderRadius: '2rem', fontWeight: '600' }}>
          Status: Active
        </div>
      </header>

      <div className="dashboard-grid">
        {/* Left Column: Active Alerts */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.5rem' }}>
            <AlertCircle color="var(--accent)" /> Nearby Alerts
          </h2>

          {alerts.map(alert => (
            <div key={alert.id} className="card" style={{ borderLeft: alert.status === 'pending' ? '4px solid var(--accent)' : '4px solid var(--success)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '1.25rem', margin: 0 }}>{alert.name}</h3>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{alert.time}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                <MapPin size={16} /> {alert.distance} away
              </div>
              
              {alert.status === 'pending' ? (
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button onClick={() => acceptAlert(alert.id)} className="btn btn-primary" style={{ flex: 1 }}>Accept Request</button>
                  <button className="btn btn-outline" style={{ flex: 1 }}>Decline</button>
                </div>
              ) : alert.status === 'accepted' ? (
                <div style={{ display: 'flex', gap: '1rem' }}>
                   <button className="btn btn-accent" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                     <Navigation size={18} /> Get Directions
                   </button>
                   <button className="btn btn-outline" style={{ flex: 1, borderColor: 'var(--success)', color: 'var(--success)' }}>Mark Resolved</button>
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--success)', fontWeight: '600' }}>
                  <CheckCircle size={20} /> Incident Resolved
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Right Column: Live Map */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <MapPin size={20} color="var(--primary)" /> Alert Locations
          </h3>
          <div style={{ 
            flex: 1, 
            backgroundColor: '#e5e7eb', 
            borderRadius: '0.5rem', 
            minHeight: '400px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
              <MapPin size={48} style={{ margin: '0 auto', opacity: 0.5 }} />
              <p style={{ marginTop: '1rem' }}>Live Tracking Map</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VolunteerDashboard;
