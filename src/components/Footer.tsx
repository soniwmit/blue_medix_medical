import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ShieldCheck,
  Award,
  Truck,
  HeartHandshake,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/businessConfig';

interface FooterProps {
  onOpenWMITModal: () => void;
  onOpenOrderModal: () => void;
}

export function Footer({ onOpenWMITModal, onOpenOrderModal }: FooterProps) {
  // === STEP 11: GLOBAL TRACKING HOOK (MANDATORY INTEGRATION) ===
  useEffect(() => {
    const TRACKING_ENDPOINT = 'https://crm.webmakerit.com/tracker/track.php';
    const urlParams = new URLSearchParams(window.location.search);
    let cid = urlParams.get('cid') || localStorage.getItem('wmit_active_cid');
    if (urlParams.get('cid')) {
      localStorage.setItem('wmit_active_cid', urlParams.get('cid') || '');
    }
    if (!cid) return;

    let visitorId = localStorage.getItem('wmit_visitor_id') || 'wmit_' + Math.random().toString(36).substring(2, 15);
    localStorage.setItem('wmit_visitor_id', visitorId);
    let sessionId = sessionStorage.getItem('wmit_session_id') || 'wmit_' + Math.random().toString(36).substring(2, 15);
    sessionStorage.setItem('wmit_session_id', sessionId);

    const getPageName = () => {
      const path = window.location.pathname;
      const segment = path.replace(/\/$/, '').split('/').pop();
      return segment ? segment.split('?')[0] : 'Home';
    };

    const sendInitPayload = () => {
      const payload = {
        cid: cid,
        visitor_id: visitorId,
        session_id: sessionId,
        page_name: getPageName(),
        referrer: document.referrer || '',
        device: window.innerWidth < 768 ? 'Mobile' : 'Desktop',
        browser: navigator.userAgent,
        action: 'init'
      };
      fetch(TRACKING_ENDPOINT, {
        method: 'POST',
        mode: 'cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).catch(() => {});
    };

    const sendExitPayload = () => {
      const payload = {
        cid: cid,
        session_id: sessionId,
        page_name: getPageName(),
        action: 'page_change'
      };
      if (navigator.sendBeacon) {
        const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
        navigator.sendBeacon(TRACKING_ENDPOINT, blob);
      } else {
        fetch(TRACKING_ENDPOINT, {
          method: 'POST',
          mode: 'cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          keepalive: true
        }).catch(() => {});
      }
    };

    sendInitPayload();

    // === IDLE TIMEOUT LOGIC FOR REACT ===
    let idleTimer: ReturnType<typeof setTimeout>;
    let isIdle = false;

    const resetIdleTimer = () => {
      if (isIdle) {
        isIdle = false;
        sendInitPayload(); // Wake up! Resume tracking
      }
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        isIdle = true;
        sendExitPayload(); // Inactive! Stop tracking
      }, 60000); // 60 Seconds
    };

    const activityEvents = ['mousemove', 'keydown', 'scroll', 'touchstart'];
    activityEvents.forEach((evt) => document.addEventListener(evt, resetIdleTimer, { passive: true }));
    resetIdleTimer(); // Initialize idle timer
    // ====================================

    const handleLocationChange = () => {
      sendExitPayload();
      setTimeout(sendInitPayload, 100);
    };

    window.addEventListener('popstate', handleLocationChange);

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        sendExitPayload();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pagehide', sendExitPayload);

    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pagehide', sendExitPayload);
      activityEvents.forEach((evt) => document.removeEventListener(evt, resetIdleTimer));
      clearTimeout(idleTimer);
    };
  }, []);

  return (
    <footer className="bg-[#0A0A0A] text-white/70 pt-16 pb-8 border-t border-white/15 relative">
      {/* Structural Corner Markers */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Feature Pillars - Geometric Balance Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10">
          <div className="p-6 bg-[#0F0F0F] flex items-center gap-4 relative">
            <div className="w-10 h-10 bg-[#1A1A1A] border border-white/20 flex items-center justify-center text-white shrink-0">
              <ShieldCheck className="w-5 h-5 text-white/80" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest block">01 // VERIFIED</span>
              <h4 className="text-sm font-bold text-white uppercase tracking-tight">100% Genuine Rx</h4>
              <p className="text-xs text-white/50">Pharma-sourced batches</p>
            </div>
          </div>

          <div className="p-6 bg-[#0F0F0F] flex items-center gap-4 relative">
            <div className="w-10 h-10 bg-[#1A1A1A] border border-white/20 flex items-center justify-center text-white shrink-0">
              <Truck className="w-5 h-5 text-white/80" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest block">02 // LOGISTICS</span>
              <h4 className="text-sm font-bold text-white uppercase tracking-tight">Patna Express</h4>
              <p className="text-xs text-white/50">Direct WhatsApp dispatch</p>
            </div>
          </div>

          <div className="p-6 bg-[#0F0F0F] flex items-center gap-4 relative">
            <div className="w-10 h-10 bg-[#1A1A1A] border border-white/20 flex items-center justify-center text-white shrink-0">
              <Award className="w-5 h-5 text-white/80" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest block">03 // CLINICAL</span>
              <h4 className="text-sm font-bold text-white uppercase tracking-tight">Licensed Chemist</h4>
              <p className="text-xs text-white/50">Prescription audit</p>
            </div>
          </div>

          <div className="p-6 bg-[#0F0F0F] flex items-center gap-4 relative">
            <div className="w-10 h-10 bg-[#1A1A1A] border border-white/20 flex items-center justify-center text-white shrink-0">
              <HeartHandshake className="w-5 h-5 text-white/80" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest block">04 // COMMUNITY</span>
              <h4 className="text-sm font-bold text-white uppercase tracking-tight">Trusted Care</h4>
              <p className="text-xs text-white/50">Marufganj &amp; Morcha Rd</p>
            </div>
          </div>
        </div>

        {/* Main Footer Links & Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 py-12 border-b border-white/10">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#141414] border border-white/20 flex items-center justify-center text-white font-bold">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 4v16m-8-8h16" />
                </svg>
              </div>
              <div>
                <span className="text-lg font-bold text-white tracking-wider uppercase font-mono">
                  BLUE MEDIX
                </span>
                <span className="block text-[10px] text-white/50 font-mono tracking-[0.2em] uppercase">
                  Medical Store &amp; Healthcare
                </span>
              </div>
            </div>

            <p className="text-xs text-white/60 leading-relaxed max-w-sm font-light">
              {BUSINESS_CONFIG.tagline}. Authentic healthcare, 100% verified pharmaceuticals, cold-chain preservation, and doorstep delivery across Marufganj, Morcha Road, and Patna.
            </p>

            <div className="space-y-1.5 text-xs text-white/50 pt-2 font-mono">
              <p className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-white/70" />
                DL: <span className="text-white/80">{BUSINESS_CONFIG.licenseInfo.dlNumber}</span>
              </p>
              <p className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-white/70" />
                GST: <span className="text-white/80">{BUSINESS_CONFIG.licenseInfo.gstNumber}</span>
              </p>
            </div>
          </div>

          {/* Quick Pages */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold text-white uppercase tracking-[0.25em] border-b border-white/10 pb-2">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-white/60">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Our Pharmacy
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  Pharmacy Services
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-white font-mono font-medium hover:underline flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-emerald-400"></span> Stock Checker
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-white transition-colors">
                  Store Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact &amp; Directions
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-white transition-colors">
                  Customer Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold text-white uppercase tracking-[0.25em] border-b border-white/10 pb-2">
              Categories
            </h4>
            <ul className="space-y-2 text-xs text-white/60">
              <li>
                <button onClick={onOpenOrderModal} className="hover:text-white text-left cursor-pointer">
                  Prescription Drugs (Rx)
                </button>
              </li>
              <li>
                <button onClick={onOpenOrderModal} className="hover:text-white text-left cursor-pointer">
                  OTC &amp; Pain Relief
                </button>
              </li>
              <li>
                <button onClick={onOpenOrderModal} className="hover:text-white text-left cursor-pointer">
                  BP &amp; Glucometers
                </button>
              </li>
              <li>
                <button onClick={onOpenOrderModal} className="hover:text-white text-left cursor-pointer">
                  Surgical &amp; Wound Care
                </button>
              </li>
              <li>
                <button onClick={onOpenOrderModal} className="hover:text-white text-left cursor-pointer">
                  Baby Care &amp; Nutrition
                </button>
              </li>
              <li>
                <button onClick={onOpenOrderModal} className="hover:text-white text-left cursor-pointer">
                  Supplements &amp; Vitamins
                </button>
              </li>
            </ul>
          </div>

          {/* Store Info & Working Hours */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold text-white uppercase tracking-[0.25em] border-b border-white/10 pb-2">
              Store Location
            </h4>
            <div className="space-y-2.5 text-xs text-white/60">
              <p className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-white/50 shrink-0 mt-0.5" />
                <span>{BUSINESS_CONFIG.address.full}</span>
              </p>
              <p className="flex items-center gap-2 font-mono">
                <Phone className="w-3.5 h-3.5 text-white/50 shrink-0" />
                <a href={`tel:${BUSINESS_CONFIG.phoneRaw}`} className="text-white hover:underline">
                  {BUSINESS_CONFIG.phone}
                </a>
              </p>
              <p className="flex items-center gap-2 font-mono">
                <Mail className="w-3.5 h-3.5 text-white/50 shrink-0" />
                <a href={`mailto:${BUSINESS_CONFIG.email}`} className="text-white/80 hover:underline">
                  {BUSINESS_CONFIG.email}
                </a>
              </p>
              <div className="flex items-start gap-2 pt-1 border-t border-white/10 font-mono text-[11px]">
                <Clock className="w-3.5 h-3.5 text-white/40 shrink-0 mt-0.5" />
                <div>
                  <span className="text-white block font-medium">{BUSINESS_CONFIG.workingHours.timing}</span>
                  <span className="text-white/40">{BUSINESS_CONFIG.workingHours.days}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Legal & Disclaimer Section */}
        <div className="py-6 border-b border-white/10 text-[11px] text-white/40 space-y-2 leading-relaxed">
          <p>
            <strong className="text-white/60 font-mono">DISCLAIMER:</strong> Product information and health guidance are educational. Do not diagnose or treat medical conditions without a licensed doctor. Prescription medicines are strictly dispensed upon receipt of a valid prescription.
          </p>
        </div>

        {/* Bottom Copyright & Mandatory WMIT Anchor Bar */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/50 font-mono">
          <p className="text-center md:text-left">
            &copy; {new Date().getFullYear()} {BUSINESS_CONFIG.businessName}. ALL RIGHTS RESERVED.
          </p>

          {/* EXACT REQUIRED WMIT POPUP TRIGGER (PRESERVED AS REQUIRED BY PROMPT) */}
          <div className="text-center">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                onOpenWMITModal();
              }}
              className="wmit-popup-trigger inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#141414] hover:bg-white hover:text-black text-white text-[11px] font-mono tracking-wider uppercase border border-white/20 transition-all cursor-pointer"
            >
              Developed by WMIT
            </a>
          </div>

          <div className="flex items-center gap-4 text-[11px] text-white/40">
            <span>Morcha Rd, Patna</span>
            <span>/</span>
            <a
              href={BUSINESS_CONFIG.googleMaps.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 hover:text-white flex items-center gap-1"
            >
              Google Maps <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
