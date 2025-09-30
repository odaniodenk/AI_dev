import React, { useEffect } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Doctors from "./pages/Doctors";
import Services from "./pages/Services";
import Booking from "./pages/Booking";
import Contact from "./pages/Contact";
import BedStatus from "./pages/BedStatus";
import Header from "./components/Header";
import Footer from "./components/Footer";
import AccessibilityProvider from "./components/AccessibilityProvider";
import AccessibilityMenu from "./components/AccessibilityMenu";
import { Toaster } from "./components/ui/sonner";

function App() {
  useEffect(() => {
    // Add keyboard shortcuts for accessibility
    const handleKeyDown = (e) => {
      // Alt + A: Open accessibility menu
      if (e.altKey && e.key === 'a') {
        e.preventDefault();
        const accessibilityButton = document.querySelector('[aria-label*="aksesibilitas"]');
        if (accessibilityButton) {
          accessibilityButton.click();
        }
      }
      
      // Esc: Close modals/menus
      if (e.key === 'Escape') {
        const openModal = document.querySelector('[role="dialog"]');
        const openMenu = document.querySelector('[aria-expanded="true"]');
        if (openModal || openMenu) {
          const closeButton = document.querySelector('[aria-label*="Tutup"]') || 
                             document.querySelector('[aria-label*="Close"]');
          if (closeButton) {
            closeButton.click();
          }
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    
    // Set document language
    document.documentElement.lang = 'id';
    
    // Add viewport meta for better mobile accessibility
    const viewport = document.querySelector('meta[name="viewport"]');
    if (viewport) {
      viewport.content = 'width=device-width, initial-scale=1, maximum-scale=5';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <AccessibilityProvider>
      <div className="App" lang="id">
        <BrowserRouter>
          {/* Skip Navigation Link */}
          <a 
            href="#main-content" 
            className="skip-nav sr-only focus:not-sr-only"
          >
            Lewati ke konten utama
          </a>
          
          <Header />
          
          <main id="main-content" role="main">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/doctors" element={<Doctors />} />
              <Route path="/services" element={<Services />} />
              <Route path="/booking" element={<Booking />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/bed-status" element={<BedStatus />} />
            </Routes>
          </main>
          
          <Footer />
          
          {/* Accessibility Menu */}
          <AccessibilityMenu />
          
          {/* Toast Notifications */}
          <Toaster 
            position="top-right"
            expand={true}
            richColors={true}
          />
          
          {/* Screen Reader Announcements */}
          <div 
            id="sr-announcements" 
            aria-live="polite" 
            aria-atomic="true" 
            className="sr-only"
          ></div>
        </BrowserRouter>
      </div>
    </AccessibilityProvider>
  );
}

export default App;