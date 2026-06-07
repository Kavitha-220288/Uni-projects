import React, { useState } from 'react';
import { UserMinus, Upload, Send } from 'lucide-react';

const ReportMissing = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setTimeout(() => {
      setSubmitted(true);
    }, 1000);
  };

  if (submitted) {
    return (
      <div className="container" style={{ padding: '4rem 1.5rem', textAlign: 'center' }}>
        <div className="card glass-panel" style={{ maxWidth: '600px', margin: '0 auto', padding: '3rem', borderTop: '4px solid var(--accent)' }}>
          <UserMinus size={64} color="var(--accent)" style={{ margin: '0 auto 1.5rem' }} />
          <h2 style={{ color: 'var(--primary-dark)', marginBottom: '1rem' }}>Missing Person Alert Broadcasted</h2>
          <p style={{ color: 'var(--text-muted)' }}>
            The details have been instantly shared with local authorities, our volunteer network, and nearby users. We will notify you immediately if any leads are found.
          </p>
          <button className="btn btn-primary" style={{ marginTop: '2rem' }} onClick={() => window.location.href='/dashboard'}>
            Return to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '3rem 1.5rem', maxWidth: '800px' }}>
      <h1 style={{ color: 'var(--accent)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <UserMinus size={32} /> Report Missing Person
      </h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Please provide accurate details. This information will be broadcasted to our network for immediate action.</p>

      <form className="card" onSubmit={handleSubmit} style={{ padding: '2.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          <div className="form-group">
            <label className="form-label">Full Name of Missing Person</label>
            <input type="text" className="form-input" required />
          </div>
          <div className="form-group">
            <label className="form-label">Age</label>
            <input type="number" className="form-input" required />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Last Known Location</label>
          <input type="text" className="form-input" placeholder="Address, landmark, or area" required />
        </div>

        <div className="form-group">
          <label className="form-label">Description (Clothing, identifying marks, etc.)</label>
          <textarea className="form-textarea" placeholder="What were they last seen wearing? Any birthmarks or tattoos?" style={{ minHeight: '120px' }} required></textarea>
        </div>

        <div className="form-group">
          <label className="form-label">Recent Photograph</label>
          <div style={{ border: '2px dashed var(--border-color)', padding: '2rem', textAlign: 'center', borderRadius: '0.5rem', backgroundColor: 'var(--surface-alt)' }}>
            <Upload size={24} color="var(--primary-light)" style={{ margin: '0 auto 1rem' }} />
            <input type="file" id="photo" className="form-input" style={{ display: 'none' }} accept="image/*" required />
            <label htmlFor="photo" className="btn btn-outline" style={{ display: 'inline-flex', gap: '0.5rem' }}>
              Upload Photo
            </label>
          </div>
        </div>

        <button type="submit" className="btn btn-accent" style={{ width: '100%', marginTop: '1rem', fontSize: '1.1rem' }}>
          <Send size={20} /> Broadcast Alert Now
        </button>
      </form>
    </div>
  );
};

export default ReportMissing;
