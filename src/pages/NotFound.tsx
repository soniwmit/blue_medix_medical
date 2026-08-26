import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Phone, Search } from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/businessConfig';
import { useSEO } from '../hooks/useSEO';

export default function NotFound() {
  useSEO({
    title: "Page Not Found",
    description: "The requested medical portal page could not be found.",
    canonicalPath: "/404"
  });

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full text-center space-y-6 bg-[#141414] p-8 border border-white/20 relative font-mono">
        <span className="absolute -top-1 -left-1 w-3 h-3 border-t border-l border-white/50"></span>
        <span className="absolute -bottom-1 -right-1 w-3 h-3 border-b border-r border-white/50"></span>

        <div className="w-14 h-14 bg-[#1A1A1A] border border-white/20 text-white mx-auto flex items-center justify-center font-black text-xl">
          404
        </div>
        <div>
          <h1 className="text-xl font-bold text-white uppercase tracking-wider font-sans">Page Not Found</h1>
          <p className="text-xs text-white/50 mt-2 font-light">
            The medical page or endpoint you are looking for is not located in the index.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="w-full sm:w-auto px-5 py-2.5 bg-white text-black hover:bg-white/90 text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 border border-white"
          >
            <Home className="w-3.5 h-3.5" /> Return Home
          </Link>
          <Link
            to="/services"
            className="w-full sm:w-auto px-5 py-2.5 bg-[#1A1A1A] hover:bg-white/10 text-white border border-white/20 text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2"
          >
            <Search className="w-3.5 h-3.5" /> Stock Checker
          </Link>
        </div>
      </div>
    </div>
  );
}
