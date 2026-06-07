import React, { useState } from 'react';
import { Phone, UserPlus, Trash2 } from 'lucide-react';

const ManageContacts = () => {
  const [contacts, setContacts] = useState([]);
  const [newContact, setNewContact] = useState({ name: '', phone: '' });

  const addContact = (e) => {
    e.preventDefault();
    if(newContact.name && newContact.phone) {
      setContacts([...contacts, { id: Date.now(), ...newContact }]);
      setNewContact({ name: '', phone: '' });
      // In a real app, this would post to the backend
    }
  };

  const removeContact = (id) => {
    setContacts(contacts.filter(c => c.id !== id));
  };

  return (
    <div className="container" style={{ padding: '3rem 1.5rem', maxWidth: '800px' }}>
      <h1 style={{ color: 'var(--primary-dark)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Phone size={32} /> Emergency Contacts
      </h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Manage the trusted individuals who will be alerted when you trigger an SOS.</p>

      <div className="card" style={{ marginBottom: '2rem' }}>
        <form onSubmit={addContact} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '1rem', alignItems: 'end' }}>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Contact Name</label>
            <input 
              type="text" 
              className="form-input" 
              value={newContact.name}
              onChange={e => setNewContact({...newContact, name: e.target.value})}
              required
            />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Phone Number</label>
            <input 
              type="tel" 
              className="form-input" 
              value={newContact.phone}
              onChange={e => setNewContact({...newContact, phone: e.target.value})}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ height: '48px' }}>
            <UserPlus size={20} /> Add
          </button>
        </form>
      </div>

      <div className="card">
        <h3 style={{ marginBottom: '1.5rem', color: 'var(--secondary)' }}>Your Trusted Network</h3>
        {contacts.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem 0' }}>No emergency contacts added yet.</p>
        ) : (
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {contacts.map(c => (
              <li key={c.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
                <div>
                  <span style={{ fontWeight: '600', display: 'block', color: 'var(--text-main)' }}>{c.name}</span>
                  <span style={{ color: 'var(--text-muted)' }}>{c.phone}</span>
                </div>
                <button onClick={() => removeContact(c.id)} className="btn btn-outline" style={{ border: 'none', color: 'var(--accent)' }}>
                  <Trash2 size={20} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default ManageContacts;
