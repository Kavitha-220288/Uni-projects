import React, { useState } from 'react';
import { Camera, Upload, ShieldCheck } from 'lucide-react';

const FileComplaint = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate backend submission
    setTimeout(() => {
      setSubmitted(true);
    }, 1000);
  };

  if (submitted) {
    return (
      <div className="container" style={{ padding: '4rem 1.5rem', textAlign: 'center' }}>
        <div className="card glass-panel" style={{ maxWidth: '600px', margin: '0 auto', padding: '3rem' }}>
          <ShieldCheck size={64} color="var(--success)" style={{ margin: '0 auto 1.5rem' }} />
          <h2 style={{ color: 'var(--primary-dark)', marginBottom: '1rem' }}>Complaint Submitted Securely</h2>
          <p style={{ color: 'var(--text-muted)' }}>
            Your complaint has been successfully recorded and forwarded to the relevant authorities. A reference number has been sent to your registered email.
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
      <h1 style={{ color: 'var(--primary-dark)', marginBottom: '0.5rem' }}>File an Official Complaint</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>All submissions are encrypted and handled with strict confidentiality.</p>

      <form className="card" onSubmit={handleSubmit} style={{ padding: '2.5rem' }}>
        <div className="form-group">
          <label className="form-label">Type of Incident</label>
          <select className="form-input" required>
            <option value="">Select a category</option>
            <option value="harassment">Harassment / Eve-teasing</option>
            <option value="domestic_violence">Domestic Violence</option>
            <option value="cybercrime">Cybercrime / Online Abuse</option>
            <option value="other">Other Illegal Activities</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Incident Location</label>
          <input type="text" className="form-input" placeholder="Enter address or landmark" required />
        </div>

        <div className="form-group">
          <label className="form-label">Detailed Description</label>
          <textarea className="form-textarea" placeholder="Please provide as much detail as possible..." style={{ minHeight: '150px' }} required></textarea>
        </div>

        <div className="form-group">
          <label className="form-label">Upload Evidence (Images/Video)</label>
          <div style={{ border: '2px dashed var(--border-color)', padding: '2rem', textAlign: 'center', borderRadius: '0.5rem', backgroundColor: 'var(--surface-alt)' }}>
            <Camera size={32} color="var(--primary-light)" style={{ margin: '0 auto 1rem' }} />
            <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>Drag and drop files here, or click to browse</p>
            <input type="file" id="evidence" className="form-input" style={{ display: 'none' }} multiple accept="image/*,video/*" />
            <label htmlFor="evidence" className="btn btn-outline" style={{ display: 'inline-flex', gap: '0.5rem' }}>
              <Upload size={18} /> Browse Files
            </label>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
          <button type="button" className="btn btn-outline" style={{ flex: 1 }} onClick={() => window.history.back()}>Cancel</button>
          <button type="submit" className="btn btn-primary" style={{ flex: 2 }}>Submit Complaint Securely</button>
        </div>
      </form>
    </div>
  );
};

export default FileComplaint;
