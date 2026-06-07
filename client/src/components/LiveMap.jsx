import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { MapPin } from 'lucide-react';

// Fix Leaflet's default icon path issues in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const LiveMap = ({ isEmergency }) => {
  const [position, setPosition] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  useEffect(() => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setPosition([pos.coords.latitude, pos.coords.longitude]);
        },
        (err) => {
          setErrorMsg('Unable to retrieve your location. Please allow location access.');
        }
      );
    } else {
      setErrorMsg('Geolocation is not supported by your browser.');
    }
  }, []);

  if (errorMsg) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--accent)' }}>
        <MapPin size={48} style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
        <p>{errorMsg}</p>
      </div>
    );
  }

  if (!position) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
        <p>Locating you securely...</p>
      </div>
    );
  }

  return (
    <div style={{ height: '100%', width: '100%', position: 'relative' }}>
      <MapContainer center={position} zoom={15} scrollWheelZoom={false} style={{ height: '100%', width: '100%', minHeight: '400px' }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={position}>
          <Popup>
            You are here.
          </Popup>
        </Marker>
      </MapContainer>

      {isEmergency && (
        <div style={{
          position: 'absolute',
          bottom: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          padding: '0.75rem 1.5rem',
          backgroundColor: 'var(--accent)',
          color: 'white',
          borderRadius: '2rem',
          fontWeight: 'bold',
          boxShadow: 'var(--shadow-glow)',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          <span className="sos-pulse" style={{ width: '10px', height: '10px', backgroundColor: 'white', borderRadius: '50%', display: 'inline-block' }}></span>
          Broadcasting Location...
        </div>
      )}
    </div>
  );
};

export default LiveMap;
