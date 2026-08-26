import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Sparkles,
  Smartphone
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/businessConfig';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useSEO } from '../hooks/useSEO';

export default function Login() {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotInput, setForgotInput] = useState('');
  const [forgotSent, setForgotSent] = useState(false);

  useSEO({
    title: "Customer & Patient Login | Blue Medix Patna",
    description: "Access your Blue Medix patient portal to manage past prescription orders, refill chronic medicines, and view computerized GST billing records.",
    keywords: "Blue Medix login, pharmacy portal Patna, patient prescription history login",
    canonicalPath: "/login"
  });

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!identifier.trim()) {
      setErrorMessage('Please enter your Email or 10-digit Mobile Number');
      return;
    }

    if (!password.trim() || password.length < 6) {
      setErrorMessage('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    // Simulate secure authentication workflow
    setTimeout(() => {
      setLoading(false);
      setLoginSuccess(true);
    }, 1200);
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (forgotInput.trim()) {
      setForgotSent(true);
      setTimeout(() => {
        setForgotSent(false);
        setShowForgotModal(false);
        setForgotInput('');
      }, 2500);
    }
  };

  return (
    <div className="space-y-8 pb-16">
      <Breadcrumbs items={[{ name: "Customer Portal Login" }]} />

      <div className="max-w-md mx-auto px-4 sm:px-6">
        <div className="bg-[#141414] border border-white/20 relative">
          <span className="absolute -top-1 -left-1 w-3 h-3 border-t border-l border-white/50"></span>
          <span className="absolute -bottom-1 -right-1 w-3 h-3 border-b border-r border-white/50"></span>

          {/* Top Brand Banner */}
          <div className="bg-[#0A0A0A] px-8 py-8 text-white text-center border-b border-white/15">
            <div className="w-12 h-12 bg-[#1A1A1A] border border-white/20 mx-auto flex items-center justify-center text-white mb-3">
              <Lock className="w-5 h-5 text-white" />
            </div>
            <div className="inline-flex items-center gap-2 px-2 py-0.5 bg-[#141414] border border-white/10 text-white/70 text-[9px] font-mono uppercase tracking-widest mb-2">
              PATIENT AUTHENTICATION
            </div>
            <h1 className="text-xl font-extrabold tracking-tight uppercase font-sans">
              Blue Medix Portal
            </h1>
            <p className="text-xs text-white/60 mt-1 font-light">
              Secure access to prescriptions, refill orders &amp; GST tax invoices
            </p>
          </div>

          <div className="p-8">
            {loginSuccess ? (
              <div className="text-center py-6 space-y-4 font-mono animate-fadeIn">
                <div className="w-12 h-12 bg-white text-black mx-auto flex items-center justify-center font-bold">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-white uppercase tracking-wider">
                  Authentication Successful
                </h3>
                <p className="text-xs text-white/60 font-light">
                  Connected to Blue Medix Patient Information Database.
                </p>
                <div className="p-4 bg-[#0F0F0F] border border-white/10 text-xs text-white/80 space-y-2 text-left">
                  <p className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-white" /> WhatsApp Rapid Ordering Active
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-white" /> Digital GST Invoices Synchronized
                  </p>
                </div>
                <button
                  onClick={() => setLoginSuccess(false)}
                  className="w-full py-2.5 bg-[#1A1A1A] hover:bg-white/10 text-white font-bold text-xs uppercase tracking-wider border border-white/20 transition-colors cursor-pointer"
                >
                  Log Out / Switch Account
                </button>
              </div>
            ) : (
              <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs font-mono text-white/80">
                {errorMessage && (
                  <div className="p-3 bg-[#0F0F0F] border border-red-400 text-red-300 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Email or Mobile */}
                <div>
                  <label htmlFor="login-identifier" className="block uppercase tracking-wider text-[10px] text-white/60 mb-1">
                    Email or Mobile Number <span className="text-white">*</span>
                  </label>
                  <div className="relative">
                    <input
                      id="login-identifier"
                      type="text"
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder="e.g. 9264448416 or yourname@gmail.com"
                      className="w-full px-3.5 py-2.5 bg-[#0F0F0F] text-white border border-white/20 focus:border-white outline-none transition-all"
                      required
                    />
                  </div>
                </div>

                {/* Password with Show/Hide */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label htmlFor="login-password" className="block uppercase tracking-wider text-[10px] text-white/60">
                      Password <span className="text-white">*</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowForgotModal(true)}
                      className="text-white/70 hover:text-white underline text-[10px] uppercase tracking-wider cursor-pointer"
                    >
                      Forgot?
                    </button>
                  </div>
                  <div className="relative">
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your account password..."
                      className="w-full pl-3.5 pr-10 py-2.5 bg-[#0F0F0F] text-white border border-white/20 focus:border-white outline-none transition-all"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white cursor-pointer"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Remember Me */}
                <div className="flex items-center justify-between pt-1">
                  <label className="flex items-center gap-2 cursor-pointer text-white/60 text-[11px]">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-3.5 h-3.5 accent-white cursor-pointer"
                    />
                    <span>Remember this device</span>
                  </label>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-white text-black hover:bg-white/90 disabled:opacity-50 font-bold uppercase tracking-wider text-xs transition-all flex items-center justify-center gap-2 cursor-pointer mt-2 border border-white"
                >
                  {loading ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                      <span>Verifying Credentials...</span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-3.5 h-3.5" />
                      <span>Authenticate Securely</span>
                    </>
                  )}
                </button>

                <div className="pt-4 border-t border-white/10 text-center space-y-2">
                  <p className="text-[10px] text-white/50 uppercase tracking-wider">
                    New customer or prescription buyer?
                  </p>
                  <p className="text-xs text-white/80 font-light">
                    Order directly without account credentials via our{' '}
                    <Link to="/services" className="text-white font-bold underline">
                      WhatsApp Quick Portal
                    </Link>
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Security Assurance Badge */}
        <div className="mt-6 text-center text-white/40 font-mono text-[10px] space-y-1 uppercase tracking-widest">
          <p className="flex items-center justify-center gap-1.5 font-bold text-white/60">
            <ShieldCheck className="w-3.5 h-3.5 text-white/70" />
            256-Bit Encrypted Healthcare Session
          </p>
          <p className="font-light">Morcha Rd, Mathani Tal, Marufganj, Patna, Bihar 800008</p>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xs animate-fadeIn">
          <div className="relative w-full max-w-sm bg-[#141414] p-6 border border-white/30 shadow-2xl space-y-4">
            <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider">
              Reset Your Portal Password
            </h3>
            <p className="text-xs text-white/60 font-light">
              Enter your registered mobile number or email to receive a password reset OTP on WhatsApp.
            </p>

            {forgotSent ? (
              <div className="p-3 bg-[#0F0F0F] border border-white/30 text-white font-mono text-xs font-bold text-center uppercase tracking-wider">
                ✓ Reset instructions dispatched to WhatsApp!
              </div>
            ) : (
              <form onSubmit={handleForgotSubmit} className="space-y-3 font-mono">
                <input
                  type="text"
                  value={forgotInput}
                  onChange={(e) => setForgotInput(e.target.value)}
                  placeholder="Enter email or 10-digit mobile..."
                  required
                  className="w-full px-3 py-2 bg-[#0F0F0F] text-white border border-white/20 focus:border-white text-xs outline-none"
                />
                <div className="flex items-center gap-2">
                  <button
                    type="submit"
                    className="flex-1 py-2 bg-white text-black hover:bg-white/90 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer border border-white"
                  >
                    Send Link
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowForgotModal(false)}
                    className="py-2 px-3 bg-[#1A1A1A] hover:bg-white/10 text-white text-xs font-bold uppercase tracking-wider border border-white/20 cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
