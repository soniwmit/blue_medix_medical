import React from 'react';
import { X, Share, PlusSquare, CheckCircle, Smartphone } from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/businessConfig';

interface IOSInstallGuideProps {
  isOpen: boolean;
  onClose: () => void;
}

export function IOSInstallGuide({ isOpen, onClose }: IOSInstallGuideProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 overflow-hidden">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          aria-label="Close guide"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-5">
          <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
            <Smartphone className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Install {BUSINESS_CONFIG.shortName} App
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Fast 1-tap medicine ordering on iOS Safari
            </p>
          </div>
        </div>

        {/* 3 Step Instruction */}
        <div className="space-y-4 text-sm text-slate-700 dark:text-slate-300">
          <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
            <div className="flex items-center justify-center w-7 h-7 rounded-full bg-emerald-600 text-white font-bold text-xs shrink-0">
              1
            </div>
            <div>
              <p className="font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                Tap the <Share className="w-4 h-4 text-emerald-600 inline" /> Share button
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Located at the bottom of your Safari screen (or top on iPad).
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
            <div className="flex items-center justify-center w-7 h-7 rounded-full bg-emerald-600 text-white font-bold text-xs shrink-0">
              2
            </div>
            <div>
              <p className="font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                Select <PlusSquare className="w-4 h-4 text-emerald-600 inline" /> Add to Home Screen
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Scroll down in the action sheet options.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
            <div className="flex items-center justify-center w-7 h-7 rounded-full bg-emerald-600 text-white font-bold text-xs shrink-0">
              3
            </div>
            <div>
              <p className="font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                Tap <CheckCircle className="w-4 h-4 text-emerald-600 inline" /> &ldquo;Add&rdquo;
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Located in the top-right corner to complete installation.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <button
            onClick={onClose}
            className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-center shadow-md transition-colors"
          >
            Got it, thanks!
          </button>
        </div>
      </div>
    </div>
  );
}
