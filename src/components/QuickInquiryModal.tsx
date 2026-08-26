import React, { useState } from 'react';
import { X, Send, PhoneCall, CheckCircle2, AlertCircle } from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/businessConfig';

interface QuickInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function QuickInquiryModal({ isOpen, onClose }: QuickInquiryModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [query, setQuery] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError('Please provide your name and phone number');
      return;
    }

    const text = encodeURIComponent(
      `*Hello ${BUSINESS_CONFIG.businessName}* 🏥\n*Quick Inquiry from Website:*\n👤 *Name:* ${name.trim()}\n📞 *Phone:* ${phone.trim()}\n❓ *Query:* ${query.trim() || 'General medicine inquiry / home delivery inquiry'}`
    );
    window.open(`https://wa.me/${BUSINESS_CONFIG.whatsappRaw}?text=${text}`, '_blank');
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs animate-fadeIn">
      <div className="relative w-full max-w-md bg-[#141414] border border-white/20 p-6 overflow-hidden">
        <span className="absolute -top-1 -left-1 w-3 h-3 border-t border-l border-white/50"></span>
        <span className="absolute -bottom-1 -right-1 w-3 h-3 border-b border-r border-white/50"></span>

        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 bg-[#1A1A1A] border border-white/10 hover:bg-white hover:text-black text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3 mb-5 border-b border-white/10 pb-4">
          <div className="w-10 h-10 bg-[#1A1A1A] border border-white/20 flex items-center justify-center text-white">
            <PhoneCall className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[9px] font-mono uppercase tracking-[0.2em] text-white/50">DIRECT DISPATCH</div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-sans">
              Quick Medicine Inquiry
            </h3>
          </div>
        </div>

        {submitted ? (
          <div className="py-8 text-center space-y-2 font-mono">
            <CheckCircle2 className="w-8 h-8 text-white mx-auto" />
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Transmission Initiated</h4>
            <p className="text-xs text-white/60 font-light">
              Connecting you with our pharmacist on WhatsApp...
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5 text-xs font-mono text-white/80">
            {error && (
              <p className="text-red-400 text-[10px] flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {error}
              </p>
            )}

            <div>
              <label htmlFor="inquiry-name" className="block uppercase tracking-wider text-[10px] text-white/60 mb-1">Your Name *</label>
              <input
                id="inquiry-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full px-3 py-2 bg-[#0F0F0F] text-white border border-white/20 focus:border-white outline-none"
              />
            </div>

            <div>
              <label htmlFor="inquiry-phone" className="block uppercase tracking-wider text-[10px] text-white/60 mb-1">Phone Number *</label>
              <input
                id="inquiry-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="10-digit mobile number"
                className="w-full px-3 py-2 bg-[#0F0F0F] text-white border border-white/20 focus:border-white outline-none"
              />
            </div>

            <div>
              <label htmlFor="inquiry-query" className="block uppercase tracking-wider text-[10px] text-white/60 mb-1">Medicine Name / Question</label>
              <textarea
                id="inquiry-query"
                rows={2}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Which medicine or product do you need?"
                className="w-full px-3 py-2 bg-[#0F0F0F] text-white border border-white/20 focus:border-white outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 bg-white text-black hover:bg-white/90 font-bold uppercase tracking-wider text-xs flex items-center justify-center gap-2 transition-all cursor-pointer border border-white mt-2"
            >
              <Send className="w-3.5 h-3.5" /> Submit via WhatsApp
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
