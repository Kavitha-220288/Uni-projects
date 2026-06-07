import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Shield } from 'lucide-react';

const Register = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [role, setRole] = useState('user');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const roleParam = params.get('role');
    if (roleParam === 'volunteer') {
      setRole('volunteer');
    }
  }, [location]);

  const handleRegister = (e) => {
    e.preventDefault();
    if (role === 'volunteer') {
      navigate('/volunteer-dashboard');
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 150px)', padding: '2rem 1rem' }}>
      <div className="card glass-panel" style={{ width: '100%', maxWidth: '500px', padding: '2.5rem' }}>
        <div className="text-center" style={{ marginBottom: '2rem' }}>
          <Shield size={48} color="var(--primary)" style={{ margin: '0 auto 1rem' }} />
          <h1 style={{ fontSize: '1.75rem', color: 'var(--secondary)' }}>Create an Account</h1>
          <p style={{ color: 'var(--text-muted)' }}>Join SafeHer and protect yourself and your community.</p>
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
          <button 
            type="button"
            onClick={() => setRole('user')}
            className={`btn ${role === 'user' ? 'btn-primary' : 'btn-outline'}`}
            style={{ flex: 1 }}
          >
            I need Protection
          </button>
          <button 
            type="button"
            onClick={() => setRole('volunteer')}
            className={`btn ${role === 'volunteer' ? 'btn-primary' : 'btn-outline'}`}
            style={{ flex: 1 }}
          >
            I want to Volunteer
          </button>
        </div>

        <form onSubmit={handleRegister}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="firstName">First Name</label>
              <input type="text" id="firstName" className="form-input" required />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="lastName">Last Name</label>
              <input type="text" id="lastName" className="form-input" required />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="email">Email</label>
            <input type="email" id="email" className="form-input" required />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="phone">Phone Number</label>
            <input type="tel" id="phone" className="form-input" required />
          </div>

          {role === 'volunteer' && (
            <div className="form-group">
              <label className="form-label" htmlFor="idProof">Government ID (For Verification)</label>
              <input type="file" id="idProof" className="form-input" accept="image/*,.pdf" required />
            </div>
          )}

          <div className="form-group">
            <label className="form-label" htmlFor="password">Password</label>
            <input type="password" id="password" className="form-input" required />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
            Create Account
          </button>
        </form>

        <p className="text-center" style={{ marginTop: '1.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: '600' }}>Login here</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
