import React from 'react';
import { X, ExternalLink, Globe, ShieldCheck, Code, Sparkles, CheckCircle2 } from 'lucide-react';

interface WMITPopupModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function WMITPopupModal({ isOpen, onClose }: WMITPopupModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs animate-fadeIn">
      <div className="relative w-full max-w-lg bg-[#141414] border border-white/20 shadow-2xl overflow-hidden font-mono">
        <span className="absolute -top-1 -left-1 w-3 h-3 border-t border-l border-white/50"></span>
        <span className="absolute -bottom-1 -right-1 w-3 h-3 border-b border-r border-white/50"></span>

        {/* Top Gradient Banner */}
        <div className="bg-[#0A0A0A] border-b border-white/15 px-6 py-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#1A1A1A] border border-white/20 flex items-center justify-center text-white font-black text-sm">
              W
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold tracking-wider uppercase font-sans">WebMaker IT Solutions</h3>
                <span className="px-1.5 py-0.5 text-[9px] font-bold bg-white text-black uppercase tracking-widest">
                  Verified
                </span>
              </div>
              <p className="text-[11px] text-white/50">Enterprise Digital &amp; Medical Web Engineering</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 bg-[#1A1A1A] border border-white/10 hover:bg-white hover:text-black text-white transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 space-y-5 text-white/70 text-xs">
          <div className="p-4 bg-[#0F0F0F] border border-white/15">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-white" />
              Digital Architecture // Blue Medix
            </h4>
            <p className="text-xs text-white/60 font-light leading-relaxed">
              This Progressive Web Application (PWA) is engineered with React, Vite, Tailwind CSS, real-time inventory management, direct WhatsApp medicine ordering API integrations, and comprehensive SEO structured schema.
            </p>
          </div>

          {/* Key Feature Specs */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 bg-[#0F0F0F] border border-white/15">
              <div className="flex items-center gap-1.5 font-bold text-white mb-1 uppercase tracking-wider text-[11px]">
                <Code className="w-3.5 h-3.5 text-white/70" />
                Stack
              </div>
              <p className="text-white/50 text-[10px]">React 19, TypeScript, Tailwind, PWA Service Worker</p>
            </div>
            <div className="p-3 bg-[#0F0F0F] border border-white/15">
              <div className="flex items-center gap-1.5 font-bold text-white mb-1 uppercase tracking-wider text-[11px]">
                <ShieldCheck className="w-3.5 h-3.5 text-white/70" />
                Quality
              </div>
              <p className="text-white/50 text-[10px]">SEO &amp; Local Schema, Zero Lag, Security Hardened</p>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-[10px] font-bold text-white/50 uppercase tracking-widest">
              Provided Solutions
            </p>
            <ul className="text-xs space-y-1.5 text-white/70 font-light">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-white shrink-0" />
                Custom Healthcare Portals &amp; Pharmacy Websites
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-white shrink-0" />
                WhatsApp CRM &amp; Automated Order Workflows
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-white shrink-0" />
                Local SEO &amp; Google Business Profile Domination
              </li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
            <a
              href="https://webmakerit.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2.5 px-4 bg-white text-black hover:bg-white/90 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all border border-white"
            >
              <Globe className="w-3.5 h-3.5" />
              Visit WebMaker IT
              <ExternalLink className="w-3 h-3" />
            </a>
            <button
              onClick={onClose}
              className="py-2.5 px-5 bg-[#1A1A1A] hover:bg-white/10 text-white text-xs font-bold uppercase tracking-wider border border-white/20 transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
