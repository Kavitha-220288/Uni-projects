import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import VolunteerDashboard from './pages/VolunteerDashboard';
import About from './pages/About';
import Contact from './pages/Contact';
import Services from './pages/Services';
import FileComplaint from './pages/FileComplaint';
import ReportMissing from './pages/ReportMissing';
import VideoCall from './pages/VideoCall';
import ManageContacts from './pages/ManageContacts';

// Assuming logo is placed in assets/logo.png
import logo from './assets/logo.png';

function App() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <Router>
      <nav className="navbar">
        <div className="container">
          <Link to="/" className="nav-brand">
            <img src={logo} alt="NaariShakthi Logo" style={{ height: '40px', width: '40px', borderRadius: '50%', objectFit: 'cover' }} />
            NaariShakthi
          </Link>

          {/* Desktop Nav */}
          <div className="nav-links">
            <Link to="/about" className="nav-link">About</Link>
            <Link to="/services" className="nav-link">Services</Link>
            <Link to="/contact" className="nav-link">Contact</Link>
            <Link to="/login" className="btn btn-outline" style={{ padding: '0.5rem 1rem' }}>Login</Link>
            <Link to="/register" className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>Get Started</Link>
          </div>

          {/* Mobile Menu Button - Hidden on desktop via CSS */}
          <button 
            className="mobile-menu-btn" 
            style={{ display: 'none' }} // Add media queries in CSS to toggle
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      <main className="page-layout">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/services" element={<Services />} />
          <Route path="/file-complaint" element={<FileComplaint />} />
          <Route path="/report-missing" element={<ReportMissing />} />
          <Route path="/video-call" element={<VideoCall />} />
          <Route path="/manage-contacts" element={<ManageContacts />} />
          
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/volunteer-dashboard" element={<VolunteerDashboard />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
