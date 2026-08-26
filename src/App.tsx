import React, { Suspense, lazy, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { WhatsAppOrderModal } from './components/WhatsAppOrderModal';
import { QuickInquiryModal } from './components/QuickInquiryModal';
import { WMITPopupModal } from './components/WMITPopupModal';

// Lazy Loaded Multi-Page SPA Routes (Step 6 & Strict Page Structure)
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Contact = lazy(() => import('./pages/Contact'));
const Login = lazy(() => import('./pages/Login'));
const NotFound = lazy(() => import('./pages/NotFound'));

// Smooth Loading Fallback for Lazy-Loaded Routes
function PageLoadingFallback() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4">
      <div className="w-12 h-12 border border-white/20 bg-[#141414] flex items-center justify-center relative">
        <div className="w-4 h-4 border-2 border-white/60 border-t-transparent animate-spin" />
        <span className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-white/40"></span>
        <span className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-white/40"></span>
      </div>
      <p className="text-[11px] font-mono tracking-[0.25em] uppercase text-white/50">
        INITIALIZING // BLUE MEDIX PATNA
      </p>
    </div>
  );
}

export function App() {
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [selectedOrderMed, setSelectedOrderMed] = useState('');
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [wmitModalOpen, setWmitModalOpen] = useState(false);

  const handleOpenOrderModal = (medicineName?: string) => {
    setSelectedOrderMed(medicineName || '');
    setOrderModalOpen(true);
  };

  const handleCloseOrderModal = () => {
    setOrderModalOpen(false);
    setSelectedOrderMed('');
  };

  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-[#0F0F0F] text-[#F0F0F0] dark:bg-[#0F0F0F] dark:text-[#F0F0F0] selection:bg-white selection:text-black font-['Plus_Jakarta_Sans',sans-serif]">
          {/* Header & Sticky Navigation */}
          <Navbar onOpenOrderModal={() => handleOpenOrderModal()} />

          {/* Main Application Pages with Lazy-Loading Suspense */}
          <main className="flex-1">
            <Suspense fallback={<PageLoadingFallback />}>
              <Routes>
                <Route
                  path="/"
                  element={
                    <Home
                      onOpenOrderModal={handleOpenOrderModal}
                      onOpenInquiryModal={() => setInquiryModalOpen(true)}
                    />
                  }
                />
                <Route
                  path="/about"
                  element={<About onOpenOrderModal={() => handleOpenOrderModal()} />}
                />
                <Route
                  path="/services"
                  element={<Services onOpenOrderModal={handleOpenOrderModal} />}
                />
                <Route
                  path="/gallery"
                  element={<Gallery />}
                />
                <Route
                  path="/contact"
                  element={<Contact onOpenOrderModal={() => handleOpenOrderModal()} />}
                />
                <Route
                  path="/login"
                  element={<Login />}
                />
                <Route
                  path="*"
                  element={<NotFound />}
                />
              </Routes>
            </Suspense>
          </main>

          {/* Mandatory Footer with Tracking & WMIT Trigger */}
          <Footer
            onOpenWMITModal={() => setWmitModalOpen(true)}
            onOpenOrderModal={() => handleOpenOrderModal()}
          />

          {/* Floating Actions (WhatsApp, Click-To-Call, Back To Top) */}
          <FloatingActions onOpenOrderModal={() => handleOpenOrderModal()} />

          {/* Reusable Global Modals */}
          <WhatsAppOrderModal
            isOpen={orderModalOpen}
            onClose={handleCloseOrderModal}
            initialMedicineName={selectedOrderMed}
          />

          <QuickInquiryModal
            isOpen={inquiryModalOpen}
            onClose={() => setInquiryModalOpen(false)}
          />

          <WMITPopupModal
            isOpen={wmitModalOpen}
            onClose={() => setWmitModalOpen(false)}
          />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
