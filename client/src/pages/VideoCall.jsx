import React, { useState, useEffect } from 'react';
import { Video, Mic, MicOff, VideoOff, PhoneOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const VideoCall = () => {
  const [isMicOn, setIsMicOn] = useState(true);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [status, setStatus] = useState('Connecting securely...');
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      setStatus('Connected with verified responder.');
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const handleEndCall = () => {
    navigate('/dashboard');
  };

  return (
    <div style={{ backgroundColor: '#000', minHeight: 'calc(100vh - 80px)', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 10 }}>
        <h2 style={{ color: 'white', margin: 0, fontSize: '1.25rem' }}>Emergency Video Assistance</h2>
        <div style={{ color: status.includes('Connected') ? '#4ade80' : '#fbbf24', display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'rgba(255,255,255,0.1)', padding: '0.5rem 1rem', borderRadius: '2rem' }}>
          <div className={status.includes('Connecting') ? "sos-pulse" : ""} style={{ width: '8px', height: '8px', backgroundColor: 'currentColor', borderRadius: '50%' }}></div>
          {status}
        </div>
      </div>

      {/* Video Area (Mockup) */}
      <div style={{ flex: 1, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {/* Remote Video Placeholder */}
        <div style={{ width: '100%', height: '100%', backgroundColor: '#111', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#333' }}>
          <Video size={100} opacity={0.2} />
          <span style={{ position: 'absolute', color: '#666', fontSize: '1.5rem' }}>Waiting for responder video...</span>
        </div>

        {/* Local Video Placeholder */}
        <div style={{ 
          position: 'absolute', 
          bottom: '2rem', 
          right: '2rem', 
          width: '200px', 
          height: '280px', 
          backgroundColor: '#333', 
          borderRadius: '1rem',
          border: '2px solid rgba(255,255,255,0.2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden'
        }}>
          {isVideoOn ? (
             <div style={{ color: '#666' }}>Your Camera</div>
          ) : (
             <div style={{ color: '#fff', backgroundColor: '#555', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
               <VideoOff size={40} />
             </div>
          )}
        </div>
      </div>

      {/* Controls */}
      <div style={{ padding: '2rem', display: 'flex', justifyContent: 'center', gap: '1.5rem', backgroundColor: 'rgba(0,0,0,0.8)' }}>
        <button 
          onClick={() => setIsMicOn(!isMicOn)}
          style={{ width: '60px', height: '60px', borderRadius: '50%', border: 'none', backgroundColor: isMicOn ? 'rgba(255,255,255,0.2)' : '#ef4444', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.2s' }}
        >
          {isMicOn ? <Mic size={24} /> : <MicOff size={24} />}
        </button>
        
        <button 
          onClick={handleEndCall}
          style={{ width: '80px', height: '60px', borderRadius: '2rem', border: 'none', backgroundColor: '#ef4444', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.2s', boxShadow: '0 0 15px rgba(239, 68, 68, 0.5)' }}
        >
          <PhoneOff size={28} />
        </button>

        <button 
          onClick={() => setIsVideoOn(!isVideoOn)}
          style={{ width: '60px', height: '60px', borderRadius: '50%', border: 'none', backgroundColor: isVideoOn ? 'rgba(255,255,255,0.2)' : '#ef4444', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.2s' }}
        >
          {isVideoOn ? <Video size={24} /> : <VideoOff size={24} />}
        </button>
      </div>
    </div>
  );
};

export default VideoCall;
