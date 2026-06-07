import React from 'react';
import { Shield, Heart, Users } from 'lucide-react';

const About = () => {
  return (
    <div className="container" style={{ padding: '4rem 1.5rem', maxWidth: '800px' }}>
      <div className="text-center" style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '3rem', color: 'var(--primary-dark)', marginBottom: '1rem' }}>About NaariShakthi</h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>Empowering Women, Ensuring Safety, Building Community.</p>
      </div>

      <div className="card" style={{ padding: '2.5rem', marginBottom: '2rem' }}>
        <h2 style={{ color: 'var(--primary)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Shield /> Our Mission
        </h2>
        <p style={{ color: 'var(--text-muted)' }}>
          NaariShakthi was founded with a singular, vital mission: to leverage technology to create a safer environment for women. We believe that every woman has the right to feel secure, whether she is at home, at work, or traveling. Our platform provides instant access to emergency services, verified volunteers, and vital support networks.
        </p>
      </div>

      <div className="card" style={{ padding: '2.5rem', marginBottom: '2rem' }}>
        <h2 style={{ color: 'var(--primary)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Heart /> Our Values
        </h2>
        <ul style={{ color: 'var(--text-muted)', paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <li><strong>Safety First:</strong> Prioritizing immediate response in critical situations.</li>
          <li><strong>Privacy & Security:</strong> Ensuring all personal data and locations are encrypted and secure.</li>
          <li><strong>Empowerment:</strong> Providing tools and resources that build confidence and independence.</li>
          <li><strong>Community:</strong> Fostering a network of trustworthy volunteers and supporters.</li>
        </ul>
      </div>

      <div className="card" style={{ padding: '2.5rem' }}>
        <h2 style={{ color: 'var(--primary)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Users /> Join the Movement
        </h2>
        <p style={{ color: 'var(--text-muted)' }}>
          NaariShakthi is more than an app; it's a movement towards a safer society. Whether you are seeking protection, looking to volunteer, or representing a support organization, there is a place for you here.
        </p>
      </div>
    </div>
  );
};

export default About;
