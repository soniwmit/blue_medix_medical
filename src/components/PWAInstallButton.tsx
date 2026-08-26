import React from 'react';
import { Smartphone, Download, Check } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { IOSInstallGuide } from './IOSInstallGuide';

interface PWAInstallButtonProps {
  className?: string;
  variant?: 'nav' | 'banner' | 'floating' | 'card';
}

export function PWAInstallButton({ className = '', variant = 'nav' }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, showIOSGuide, triggerInstall, closeIOSGuide } = usePWAInstall();

  if (isInstalled) {
    if (variant === 'nav') return null;
    return (
      <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 ${className}`}>
        <Check className="w-3.5 h-3.5" /> App Installed
      </div>
    );
  }

  // If not installable and not in dev/banner mode, keep clean
  if (!isInstallable && variant === 'nav') {
    // Show subtle install button on supported navigation
    return (
      <>
        <button
          onClick={triggerInstall}
          type="button"
          aria-label="Add Blue Medix to Home Screen"
          className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 transition-all hover:scale-105 active:scale-95 cursor-pointer ${className}`}
        >
          <span className="text-sm">📲</span> Add to Home
        </button>
        <IOSInstallGuide isOpen={showIOSGuide} onClose={closeIOSGuide} />
      </>
    );
  }

  return (
    <>
      <button
        onClick={triggerInstall}
        type="button"
        aria-label="Add to Home Screen"
        className={`inline-flex items-center justify-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer ${
          variant === 'nav'
            ? 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-emerald-500/20 hover:shadow-md hover:scale-102 active:scale-98'
            : 'bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 shadow-sm'
        } ${className}`}
      >
        <span className="text-base leading-none">📲</span>
        <span>Add to Home</span>
      </button>
      <IOSInstallGuide isOpen={showIOSGuide} onClose={closeIOSGuide} />
    </>
  );
}
