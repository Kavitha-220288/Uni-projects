import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, Search, AlertTriangle, HeartPulse, Headphones, Bell, Info } from 'lucide-react';

const Services = () => {
  const servicesList = [
    {
      title: 'File a Complaint',
      icon: <FileText size={32} color="white" />,
      desc: 'Submit official complaints with image evidence securely to authorities.',
      link: '/file-complaint',
      color: 'var(--primary)'
    },
    {
      title: 'Report Missing Person',
      icon: <Search size={32} color="white" />,
      desc: 'Broadcast missing person details immediately to our volunteer network.',
      link: '/report-missing',
      color: 'var(--accent)'
    },
    {
      title: 'Report Illegal Activities',
      icon: <AlertTriangle size={32} color="white" />,
      desc: 'Anonymously report harassment or illegal activities in your area.',
      link: '/file-complaint', // Can route to a specialized form later
      color: 'var(--warning)'
    },
    {
      title: 'Family Counselling',
      icon: <HeartPulse size={32} color="white" />,
      desc: 'Connect with certified counsellors for domestic support and mental health.',
      link: '/contact',
      color: '#ec4899' // Pink
    },
    {
      title: 'Volunteers Helpline',
      icon: <Headphones size={32} color="white" />,
      desc: 'Direct line to our trained support staff for immediate non-SOS assistance.',
      link: '/contact',
      color: 'var(--success)'
    },
    {
      title: 'Crime Alerts',
      icon: <Bell size={32} color="white" />,
      desc: 'View active crime alerts and unsafe zones reported by the community.',
      link: '/dashboard',
      color: '#8b5cf6' // Purple
    },
    {
      title: 'Safety Tips',
      icon: <Info size={32} color="white" />,
      desc: 'Access our library of self-defense tutorials and safety protocols.',
      link: '/about',
      color: '#0ea5e9' // Light blue
    }
  ];

  return (
    <div className="container" style={{ padding: '4rem 1.5rem' }}>
      <div className="text-center" style={{ marginBottom: '4rem' }}>
        <h1 style={{ fontSize: '3rem', color: 'var(--primary-dark)', marginBottom: '1rem' }}>NaariShakthi Services</h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>Comprehensive support, reporting, and safety tools at your fingertips.</p>
      </div>

      <div className="service-grid">
        {servicesList.map((service, idx) => (
          <Link to={service.link} key={idx} className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '2rem', transition: 'transform 0.2s', textDecoration: 'none' }}>
            <div style={{ backgroundColor: service.color, width: '70px', height: '70px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', boxShadow: 'var(--shadow-md)' }}>
              {service.icon}
            </div>
            <h3 style={{ fontSize: '1.25rem', color: 'var(--secondary)', marginBottom: '0.75rem' }}>{service.title}</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{service.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Services;
