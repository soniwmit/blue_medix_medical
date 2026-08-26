import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import {
  Phone,
  MessageSquare,
  Menu,
  X,
  Sun,
  Moon,
  ShieldCheck,
  MapPin,
  Clock,
  LogIn,
  Search
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/businessConfig';
import { PWAInstallButton } from './PWAInstallButton';
import { useTheme } from '../context/ThemeContext';

interface NavbarProps {
  onOpenOrderModal: () => void;
}

export function Navbar({ onOpenOrderModal }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
    { name: 'Login', path: '/login', icon: LogIn }
  ];

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-200">
      {/* Top Utility Bar */}
      <div className="bg-[#0A0A0A] text-white/70 text-xs py-2 px-4 border-b border-white/10 font-mono">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          {/* Left: Location & Hours */}
          <div className="flex items-center gap-4 text-[10px] tracking-wider uppercase">
            <span className="flex items-center gap-1.5 text-white/80">
              <MapPin className="w-3 h-3 text-white/50 shrink-0" />
              <span className="hidden sm:inline">Morcha Rd, Mathani Tal,</span> Marufganj, Patna
            </span>
            <span className="hidden md:flex items-center gap-1.5 text-white/50">
              <Clock className="w-3 h-3 text-white/40 shrink-0" />
              {BUSINESS_CONFIG.workingHours.timing} (Daily)
            </span>
          </div>

          {/* Right: Hotline & Emergency */}
          <div className="flex items-center gap-4 ml-auto text-[10px] tracking-wider uppercase">
            <span className="hidden lg:inline-flex items-center gap-1 text-emerald-400 font-medium">
              <ShieldCheck className="w-3 h-3" /> Licensed Community Pharmacy
            </span>
            <a
              href={`tel:${BUSINESS_CONFIG.phoneRaw}`}
              className="flex items-center gap-1.5 text-white hover:text-white/70 transition-colors font-mono font-medium"
            >
              <Phone className="w-3 h-3 text-white/60" />
              <span>{BUSINESS_CONFIG.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`w-full bg-[#0F0F0F]/95 backdrop-blur-md transition-all border-b border-white/10 ${
          scrolled ? 'border-white/20 shadow-2xl' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Business Logo & Name */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 sm:w-11 sm:h-11 bg-[#1A1A1A] border border-white/20 flex items-center justify-center text-white relative transition-transform group-hover:border-white/40 shrink-0">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter">
                  <path d="M12 4v16m-8-8h16" />
                </svg>
                <span className="absolute -top-0.5 -left-0.5 w-1.5 h-1.5 border-t border-l border-white/60"></span>
                <span className="absolute -bottom-0.5 -right-0.5 w-1.5 h-1.5 border-b border-r border-white/60"></span>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="text-base sm:text-lg font-bold tracking-tight text-[#F0F0F0] leading-none uppercase">
                    BLUE MEDIX
                  </span>
                  <span className="px-1.5 py-0.5 text-[9px] font-mono tracking-widest bg-white/10 text-white/80 border border-white/15 uppercase">
                    PATNA
                  </span>
                </div>
                <span className="text-[10px] font-mono text-white/50 tracking-[0.2em] uppercase mt-0.5">
                  Medical Store &amp; Rx
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] transition-all flex items-center gap-1.5 ${
                      isActive
                        ? 'text-white border-b-2 border-white bg-white/5'
                        : 'text-white/60 hover:text-white hover:bg-white/5'
                    }`
                  }
                >
                  {link.icon && <link.icon className="w-3.5 h-3.5" />}
                  {link.name}
                </NavLink>
              ))}
            </div>

            {/* Right Action Controls */}
            <div className="hidden md:flex items-center gap-3">
              {/* PWA Install Button */}
              <PWAInstallButton variant="nav" />

              {/* Dark Mode Toggle */}
              <button
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className="p-2 border border-white/15 bg-[#141414] text-white/70 hover:text-white hover:border-white/30 transition-colors cursor-pointer"
              >
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4 text-white/80" />
                ) : (
                  <Moon className="w-4 h-4 text-white/80" />
                )}
              </button>

              {/* WhatsApp Medicine Order CTA */}
              <button
                onClick={onOpenOrderModal}
                className="px-4 py-2 bg-white hover:bg-white/90 text-black text-xs font-mono font-bold tracking-wider uppercase flex items-center gap-2 transition-all cursor-pointer border border-white"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp Order</span>
              </button>
            </div>

            {/* Mobile Controls (Theme + Hamburger) */}
            <div className="flex items-center gap-2 lg:hidden">
              <PWAInstallButton variant="nav" className="text-[10px] px-2 py-1 font-mono uppercase" />

              <button
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className="p-2 border border-white/15 text-white/80 hover:bg-white/10"
              >
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4 text-white/80" />
                ) : (
                  <Moon className="w-4 h-4 text-white/80" />
                )}
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle menu"
                className="p-2 border border-white/15 text-white hover:bg-white/10 focus:outline-none"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0F0F0F] border-b border-white/15 px-4 pt-2 pb-6 space-y-3 animate-fadeIn">
            <div className="space-y-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3 py-2.5 text-xs font-mono tracking-widest uppercase transition-all ${
                      isActive
                        ? 'bg-white text-black font-bold'
                        : 'text-white/70 hover:bg-white/10 hover:text-white border border-white/5'
                    }`
                  }
                >
                  <span className="flex items-center gap-2">
                    {link.icon && <link.icon className="w-3.5 h-3.5" />}
                    {link.name}
                  </span>
                  <span className="text-[10px] opacity-40">→</span>
                </NavLink>
              ))}
            </div>

            <div className="pt-3 border-t border-white/15 space-y-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenOrderModal();
                }}
                className="w-full py-2.5 px-4 bg-white text-black font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 border border-white"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                Order via WhatsApp
              </button>

              <a
                href={`tel:${BUSINESS_CONFIG.phoneRaw}`}
                className="w-full py-2.5 px-4 bg-[#1A1A1A] text-white font-mono text-xs uppercase tracking-wider flex items-center justify-center gap-2 border border-white/15"
              >
                <Phone className="w-3.5 h-3.5 text-white/60" />
                Call: {BUSINESS_CONFIG.phone}
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
