import React, { useState, useEffect } from 'react';
import { ArrowUp, Phone, MessageSquare } from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/businessConfig';

interface FloatingActionsProps {
  onOpenOrderModal: () => void;
}

export function FloatingActions({ onOpenOrderModal }: FloatingActionsProps) {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="fixed bottom-6 right-5 z-40 flex flex-col items-end gap-3 pointer-events-auto font-mono">
      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          aria-label="Back to top"
          className="w-10 h-10 bg-[#141414] text-white border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all cursor-pointer shadow-lg"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* Floating Call Button */}
      <a
        href={`tel:${BUSINESS_CONFIG.phoneRaw}`}
        aria-label="Call Blue Medix Pharmacist"
        className="w-11 h-11 bg-[#1A1A1A] border border-white/20 text-white flex items-center justify-center transition-all hover:bg-white hover:text-black group relative shadow-lg"
      >
        <Phone className="w-4 h-4" />
        <span className="absolute right-14 bg-[#0F0F0F] text-white border border-white/20 text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          Call: 9264448416
        </span>
      </a>

      {/* Floating WhatsApp Medicine Order Button */}
      <button
        onClick={onOpenOrderModal}
        aria-label="Order Medicines on WhatsApp"
        className="h-11 px-3.5 bg-white text-black border border-white flex items-center gap-2 transition-all hover:bg-white/90 group relative cursor-pointer font-bold text-xs uppercase tracking-wider shadow-xl"
      >
        <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
        <MessageSquare className="w-4 h-4" />
        <span className="hidden sm:inline">WhatsApp Order</span>
        <span className="absolute right-full mr-3 bg-[#0F0F0F] text-white border border-white/20 text-[10px] uppercase tracking-wider font-bold px-3 py-1.5 shadow-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          Fast WhatsApp Dispensing
        </span>
      </button>
    </div>
  );
}
