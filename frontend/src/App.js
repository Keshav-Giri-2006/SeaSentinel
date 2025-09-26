import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { motion } from 'framer-motion';

// Components
import Navbar from './components/Navbar';
import MobileNav from './components/MobileNav';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import LiveMap from './pages/LiveMap';
import ReportHazard from './pages/ReportHazard';
import SocialFeed from './pages/SocialFeed';
import Helpline from './pages/Helpline';
import About from './pages/About';
import AdminDashboard from './pages/AdminDashboard';

// Context
import { HazardProvider } from './context/HazardContext';
import { AlertProvider } from './context/AlertContext';

function App() {
  return (
    <HazardProvider>
      <AlertProvider>
        <Router>
          <div className="min-h-screen bg-gradient-to-br from-ocean-50 to-wave-100">
            <Navbar />
            
            <main className="relative">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/map" element={<LiveMap />} />
                <Route path="/report" element={<ReportHazard />} />
                <Route path="/social" element={<SocialFeed />} />
                <Route path="/helpline" element={<Helpline />} />
                <Route path="/about" element={<About />} />
                <Route path="/admin" element={<AdminDashboard />} />
              </Routes>
            </main>
            
            <Footer />
            <MobileNav />
            
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 4000,
                style: {
                  background: 'rgba(255, 255, 255, 0.95)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(14, 165, 233, 0.2)',
                  borderRadius: '12px',
                  boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
                },
                success: {
                  iconTheme: {
                    primary: '#10b981',
                    secondary: '#ffffff',
                  },
                },
                error: {
                  iconTheme: {
                    primary: '#ef4444',
                    secondary: '#ffffff',
                  },
                },
              }}
            />
          </div>
        </Router>
      </AlertProvider>
    </HazardProvider>
  );
}

export default App;

