import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  MessageSquare,
  Navigation,
  ShieldCheck,
  Award,
  Truck,
  HeartPulse,
  ThermometerSnowflake,
  CheckCircle2,
  Clock,
  MapPin,
  Star,
  ChevronRight,
  Sparkles,
  ArrowRight,
  Activity,
  Pill,
  Stethoscope,
  ShieldPlus,
  HeartHandshake,
  Mail,
  Search,
  ExternalLink
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/businessConfig';
import { SERVICES_DATA } from '../data/servicesData';
import { REVIEWS_DATA, REVIEWS_SUMMARY } from '../data/reviewsData';
import { FAQS_DATA } from '../data/faqsData';
import { HEALTH_TIPS_DATA } from '../data/healthTipsData';
import { useSEO } from '../hooks/useSEO';

interface HomeProps {
  onOpenOrderModal: (medicineName?: string) => void;
  onOpenInquiryModal: () => void;
}

export default function Home({ onOpenOrderModal, onOpenInquiryModal }: HomeProps) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  // Home Page SEO & Local Pharmacy Schema
  useSEO({
    title: "Genuine Medicines & Fast Delivery in Marufganj Patna",
    description: "Blue Medix Medical Store in Morcha Rd, Marufganj, Patna. Providing genuine allopathic medicines, OTC drugs, surgical supplies, baby care, health devices & 24x7 WhatsApp medicine ordering.",
    keywords: "Blue Medix Medical Store Patna, pharmacy Marufganj Patna, chemist Morcha Road Patna, buy medicines online Patna, WhatsApp pharmacy Patna",
    canonicalPath: "/",
    schema: {
      "@context": "https://schema.org",
      "@type": "Pharmacy",
      "name": BUSINESS_CONFIG.businessName,
      "image": "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=1200&q=80",
      "telephone": BUSINESS_CONFIG.phone,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": BUSINESS_CONFIG.address.street,
        "addressLocality": BUSINESS_CONFIG.address.city,
        "addressRegion": BUSINESS_CONFIG.address.state,
        "postalCode": BUSINESS_CONFIG.address.pincode,
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "25.6094",
        "longitude": "85.2014"
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          "opens": "08:00",
          "closes": "22:30"
        }
      ],
      "priceRange": "₹"
    }
  });

  const featuredServices = SERVICES_DATA.filter((s) => s.featuredInHome).slice(0, 6);
  const featuredFaqs = FAQS_DATA.filter((f) => f.featuredInHome).slice(0, 4);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Pill':
        return <Pill className="w-6 h-6" />;
      case 'Stethoscope':
        return <Stethoscope className="w-6 h-6" />;
      case 'Activity':
        return <Activity className="w-6 h-6" />;
      case 'ShieldPlus':
        return <ShieldPlus className="w-6 h-6" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-6 h-6" />;
      case 'Sparkles':
      default:
        return <Sparkles className="w-6 h-6" />;
    }
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSubscribed(true);
    }
  };

  return (
    <div className="space-y-16 sm:space-y-24 pb-12">
      {/* 1. HERO BANNER - GEOMETRIC BALANCE */}
      <section className="relative overflow-hidden bg-[#0A0A0A] text-[#F0F0F0] pt-12 pb-20 lg:pt-20 lg:pb-28 border-b border-white/10">
        {/* Subtle geometric grid overlay */}
        <div className="absolute inset-0 geo-grid opacity-30 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              {/* Verified Trust Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#141414] border border-white/20 text-white/90 text-[10px] font-mono tracking-[0.2em] uppercase">
                <span className="w-1.5 h-1.5 bg-emerald-400"></span>
                <span>PATNA // NEIGHBORHOOD LICENSED PHARMACY</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight uppercase font-sans">
                GENUINE MEDICINES &amp; <span className="text-white underline decoration-white/30 decoration-1 underline-offset-8">COMMUNITY</span> HEALTHCARE
              </h1>

              <p className="text-sm sm:text-base text-white/70 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
                Providing verified pharmaceuticals, cold-chain biologics, surgical supplies, and patient-first healthcare at ethical prices in Marufganj, Patna.
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <a
                  href={`tel:${BUSINESS_CONFIG.phoneRaw}`}
                  className="px-6 py-3.5 bg-white text-black font-mono font-bold text-xs uppercase tracking-wider flex items-center gap-2.5 hover:bg-white/90 transition-all border border-white"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Store</span>
                </a>

                <button
                  onClick={() => onOpenOrderModal()}
                  className="px-6 py-3.5 bg-[#1A1A1A] hover:bg-[#222222] text-white font-mono font-bold text-xs uppercase tracking-wider flex items-center gap-2.5 border border-white/30 transition-all cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                  <span>WhatsApp Order</span>
                </button>

                <a
                  href={BUSINESS_CONFIG.googleMaps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3.5 bg-transparent hover:bg-white/5 text-white/80 font-mono text-xs uppercase tracking-wider flex items-center gap-2 border border-white/15 transition-all"
                >
                  <Navigation className="w-3.5 h-3.5 text-white/60" />
                  <span>Directions</span>
                </a>
              </div>

              {/* Key Trust Highlights - Axial Grid */}
              <div className="pt-6 grid grid-cols-3 gap-px bg-white/10 border border-white/10 text-left font-mono">
                <div className="p-4 bg-[#0F0F0F]">
                  <p className="text-xl sm:text-2xl font-bold text-white tracking-tight">100%</p>
                  <p className="text-[10px] text-white/50 uppercase tracking-widest mt-0.5">Genuine Rx</p>
                </div>
                <div className="p-4 bg-[#0F0F0F]">
                  <p className="text-xl sm:text-2xl font-bold text-emerald-400 tracking-tight">2-8°C</p>
                  <p className="text-[10px] text-white/50 uppercase tracking-widest mt-0.5">Cold Chain</p>
                </div>
                <div className="p-4 bg-[#0F0F0F]">
                  <p className="text-xl sm:text-2xl font-bold text-white tracking-tight">1-2 HR</p>
                  <p className="text-[10px] text-white/50 uppercase tracking-widest mt-0.5">Patna Express</p>
                </div>
              </div>
            </div>

            {/* Right Card / Visual Showcase */}
            <div className="lg:col-span-5">
              <div className="relative bg-[#141414] border border-white/20 p-6 sm:p-8 space-y-6 shadow-2xl">
                <span className="absolute -top-1 -left-1 w-2.5 h-2.5 border-t border-l border-white/80"></span>
                <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 border-b border-r border-white/80"></span>

                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-white text-black flex items-center justify-center font-mono font-bold text-base">
                      +
                    </div>
                    <div>
                      <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider">Fast Rx Dispatch</h3>
                      <p className="text-[11px] text-white/50 font-mono">Marufganj Mandi, Patna</p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 text-[10px] font-mono uppercase tracking-widest bg-white/10 text-white/80 border border-white/15">
                    OPEN DAILY
                  </span>
                </div>

                <div className="space-y-3 text-xs text-white/70 font-light">
                  <div className="p-3 bg-[#1A1A1A] border border-white/10 flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-white/70 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-mono text-xs font-bold text-white uppercase tracking-wider block">01 // Prescription Audit</span>
                      <p className="text-white/50 text-[11px]">Upload prescription photo for verified pharmacist review.</p>
                    </div>
                  </div>

                  <div className="p-3 bg-[#1A1A1A] border border-white/10 flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-white/70 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-mono text-xs font-bold text-white uppercase tracking-wider block">02 // GST Billing &amp; Batch</span>
                      <p className="text-white/50 text-[11px]">Computerized invoice with expiry and batch validation.</p>
                    </div>
                  </div>

                  <div className="p-3 bg-[#1A1A1A] border border-white/10 flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-white/70 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-mono text-xs font-bold text-white uppercase tracking-wider block">03 // Doorstep Dispatch</span>
                      <p className="text-white/50 text-[11px]">Hand-delivered with temperature control precautions.</p>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => onOpenOrderModal()}
                    className="w-full py-3 bg-white hover:bg-white/90 text-black font-mono font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 border border-white cursor-pointer"
                  >
                    <MessageSquare className="w-3.5 h-3.5" /> Start WhatsApp Medicine Order
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SHORT ABOUT PREVIEW - GEOMETRIC BALANCE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 bg-[#141414] border border-white/15 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative">
          <span className="absolute -top-1 -left-1 w-3 h-3 border-t border-l border-white/40"></span>
          <span className="absolute -bottom-1 -right-1 w-3 h-3 border-b border-r border-white/40"></span>

          <div className="lg:col-span-7 space-y-4">
            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-white/50 block">
              EST. PATNA // ABOUT BLUE MEDIX
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight uppercase font-sans">
              Authentic Pharmaceuticals &amp; Patient-First Service
            </h2>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-light">
              Located on Morcha Road near Mathani Tal in Marufganj, Patna, Blue Medix Medical Store has served as a cornerstone of dependable community healthcare. We eliminate counterfeit drug risks by obtaining all pharmaceuticals strictly from authorized corporate distribution channels.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs font-mono text-white/70">
              <div className="flex items-center gap-2 p-2 bg-[#1A1A1A] border border-white/10">
                <CheckCircle2 className="w-3.5 h-3.5 text-white/60 shrink-0" />
                <span>Licensed Pharmacists On-Duty</span>
              </div>
              <div className="flex items-center gap-2 p-2 bg-[#1A1A1A] border border-white/10">
                <CheckCircle2 className="w-3.5 h-3.5 text-white/60 shrink-0" />
                <span>Computerized GST Invoices</span>
              </div>
              <div className="flex items-center gap-2 p-2 bg-[#1A1A1A] border border-white/10">
                <CheckCircle2 className="w-3.5 h-3.5 text-white/60 shrink-0" />
                <span>24x7 WhatsApp Prescription Care</span>
              </div>
              <div className="flex items-center gap-2 p-2 bg-[#1A1A1A] border border-white/10">
                <CheckCircle2 className="w-3.5 h-3.5 text-white/60 shrink-0" />
                <span>Cold-Chain Refrigerator Facility</span>
              </div>
            </div>
            <div className="pt-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1A1A1A] hover:bg-white hover:text-black text-white font-mono font-bold text-xs uppercase tracking-wider transition-all border border-white/20"
              >
                <span>Read Story &amp; Certifications</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="p-2 border border-white/20 bg-[#1A1A1A]">
              <img
                src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=800&q=80"
                alt="Blue Medix Medical Store Pharmacy in Patna"
                className="object-cover w-full h-64 sm:h-72 grayscale contrast-125 brightness-90"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-3 -right-3 p-3 bg-white text-black font-mono text-xs font-bold flex items-center gap-2 border border-white">
              <Award className="w-4 h-4" />
              <div>
                <p className="font-bold text-xs uppercase tracking-wider">Licensed Chemist</p>
                <p className="text-[10px] opacity-70">Patna, Bihar 800008</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED SERVICES - GEOMETRIC GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-white/50 block">
              CATALOG // HEALTHCARE SECTORS
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight uppercase font-sans mt-1">
              Featured Pharmacy Services
            </h2>
            <p className="text-xs sm:text-sm text-white/60 mt-1 max-w-xl font-light">
              Comprehensive medical categories tailored to keep your family healthy, safe, and supported.
            </p>
          </div>

          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-xs font-mono font-bold text-white hover:text-white/70 uppercase tracking-wider"
          >
            <span>View All Categories &amp; Stock</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredServices.map((srv, idx) => (
            <div
              key={srv.id}
              className="p-6 bg-[#141414] border border-white/15 flex flex-col justify-between hover:border-white/40 transition-all relative group"
            >
              <span className="absolute top-2 right-2 text-[10px] font-mono text-white/30">
                0{idx + 1} //
              </span>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 bg-[#1A1A1A] border border-white/20 text-white flex items-center justify-center">
                    {getServiceIcon(srv.iconName)}
                  </div>
                  <span className="px-2 py-0.5 text-[9px] font-mono uppercase tracking-widest bg-white/10 text-white/70 border border-white/10">
                    {srv.badge}
                  </span>
                </div>

                <h3 className="text-base font-mono font-bold text-white uppercase tracking-wider">
                  {srv.title}
                </h3>

                <p className="text-xs text-white/60 leading-relaxed font-light">
                  {srv.shortDesc}
                </p>

                <ul className="space-y-1.5 pt-2 text-xs text-white/50 font-mono">
                  {srv.items.slice(0, 3).map((it, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-white/60" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 mt-4 border-t border-white/10 flex items-center justify-between">
                <button
                  onClick={() => onOpenOrderModal(srv.title)}
                  className="text-xs font-mono font-bold text-white hover:underline flex items-center gap-1 cursor-pointer uppercase tracking-wider"
                >
                  <span>{srv.actionText}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center pt-2">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black hover:bg-white/90 font-mono font-bold text-xs uppercase tracking-wider transition-all border border-white"
          >
            <span>Explore All 8+ Pharmacy Categories &amp; Live Stock Checker</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* 4. WHY CHOOSE US - GEOMETRIC ACCENT GRID */}
      <section className="bg-[#0A0A0A] py-16 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-white/50 block">
              BENCHMARKS // QUALITY PROTOCOLS
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight uppercase font-sans">
              Why Patna Families Trust Blue Medix
            </h2>
            <p className="text-xs sm:text-sm text-white/60 font-light">
              Strict quality protocols and patient-first dedication make us the most dependable chemist in Marufganj.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10">
            <div className="p-6 bg-[#0F0F0F] space-y-3">
              <div className="w-9 h-9 bg-[#1A1A1A] border border-white/20 text-white flex items-center justify-center">
                <ShieldCheck className="w-4 h-4 text-white/80" />
              </div>
              <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider">100% Genuine Guarantee</h3>
              <p className="text-xs text-white/60 leading-relaxed font-light">
                Zero compromise on medicine quality. We procure directly from licensed pharma companies with verifiable batch numbers.
              </p>
            </div>

            <div className="p-6 bg-[#0F0F0F] space-y-3">
              <div className="w-9 h-9 bg-[#1A1A1A] border border-white/20 text-white flex items-center justify-center">
                <ThermometerSnowflake className="w-4 h-4 text-white/80" />
              </div>
              <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider">Cold-Chain (2-8°C)</h3>
              <p className="text-xs text-white/60 leading-relaxed font-light">
                Insulins, vaccines, and biologics are continuously refrigerated under monitored temperature controls 24 hours a day.
              </p>
            </div>

            <div className="p-6 bg-[#0F0F0F] space-y-3">
              <div className="w-9 h-9 bg-[#1A1A1A] border border-white/20 text-white flex items-center justify-center">
                <Truck className="w-4 h-4 text-white/80" />
              </div>
              <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider">Express Local Delivery</h3>
              <p className="text-xs text-white/60 leading-relaxed font-light">
                Doorstep medicine delivery across Marufganj, Morcha Road, and surrounding Patna areas within 1 to 2 hours.
              </p>
            </div>

            <div className="p-6 bg-[#0F0F0F] space-y-3">
              <div className="w-9 h-9 bg-[#1A1A1A] border border-white/20 text-white flex items-center justify-center">
                <Award className="w-4 h-4 text-white/80" />
              </div>
              <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider">Fair &amp; Affordable Pricing</h3>
              <p className="text-xs text-white/60 leading-relaxed font-light">
                Maximum savings on essential and chronic medications, alongside transparent computerized GST tax invoices.
              </p>
            </div>

            <div className="p-6 bg-[#0F0F0F] space-y-3">
              <div className="w-9 h-9 bg-[#1A1A1A] border border-white/20 text-white flex items-center justify-center">
                <Stethoscope className="w-4 h-4 text-white/80" />
              </div>
              <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider">Rx Audit by Pharmacists</h3>
              <p className="text-xs text-white/60 leading-relaxed font-light">
                Registered pharmacists carefully examine doctor prescriptions, correct dosages, and potential contraindications.
              </p>
            </div>

            <div className="p-6 bg-[#0F0F0F] space-y-3">
              <div className="w-9 h-9 bg-[#1A1A1A] border border-white/20 text-white flex items-center justify-center">
                <Clock className="w-4 h-4 text-white/80" />
              </div>
              <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider">7 Days Open &amp; WhatsApp</h3>
              <p className="text-xs text-white/60 leading-relaxed font-light">
                Store open 8:00 AM – 10:30 PM every day with round-the-clock WhatsApp support for urgent prescription needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FEATURED POPULAR MEDICINES PREVIEW - GEOMETRIC */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-white/50 block">
              INVENTORY // IMMEDIATE DISPATCH
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight uppercase font-sans mt-1">
              Featured Medicines &amp; Essentials
            </h2>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-white hover:text-white/70 uppercase tracking-wider"
          >
            <Search className="w-3.5 h-3.5" /> Check Live Stock Checker →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { name: "Paracetamol 650mg (Dolo 650)", brand: "Micro Labs", price: "₹34.00", category: "Fever & Pain", status: "In Stock" },
            { name: "Augmentin 625 Duo", brand: "GSK", price: "₹215.50", category: "Antibiotics", status: "In Stock" },
            { name: "Omron BP Monitor (HEM-7120)", brand: "Omron Healthcare", price: "₹2,250.00", category: "Diagnostic", status: "Limited Stock" },
            { name: "Pan 40 (Pantoprazole)", brand: "Alkem Pharma", price: "₹165.00", category: "Antacid", status: "In Stock" }
          ].map((item, idx) => (
            <div
              key={idx}
              className="p-5 bg-[#141414] border border-white/15 flex flex-col justify-between hover:border-white/30 transition-all"
            >
              <div>
                <div className="flex items-center justify-between text-[10px] font-mono mb-2">
                  <span className="text-white/50 uppercase tracking-wider">{item.category}</span>
                  <span className="px-1.5 py-0.5 text-[9px] font-bold bg-white/10 text-white/90 border border-white/15 uppercase">
                    {item.status}
                  </span>
                </div>
                <h4 className="text-sm font-mono font-bold text-white uppercase tracking-tight">{item.name}</h4>
                <p className="text-xs text-white/50 font-light mt-0.5">{item.brand}</p>
              </div>

              <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between font-mono">
                <span className="text-sm font-bold text-white">{item.price}</span>
                <button
                  onClick={() => onOpenOrderModal(item.name)}
                  className="px-3 py-1.5 bg-white hover:bg-white/90 text-black text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer border border-white"
                >
                  Order
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. CUSTOMER REVIEWS PREVIEW - GEOMETRIC */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="p-8 sm:p-10 bg-[#141414] border border-white/15 text-white relative">
          <span className="absolute -top-1 -left-1 w-3 h-3 border-t border-l border-white/40"></span>
          <span className="absolute -bottom-1 -right-1 w-3 h-3 border-b border-r border-white/40"></span>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/10">
            <div>
              <div className="flex items-center gap-1.5 text-white/90 mb-2 font-mono text-xs">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-white text-white" />
                ))}
                <span className="ml-2 font-bold text-white">
                  {REVIEWS_SUMMARY.googleRating} / 5.0 RATING
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight uppercase font-sans">
                Trusted by 300+ Patients &amp; Physicians
              </h2>
              <p className="text-xs sm:text-sm text-white/60 mt-1 font-light">
                Authentic feedback summarized from our patrons across Patna City &amp; Marufganj.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={BUSINESS_CONFIG.googleMaps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 bg-[#1A1A1A] hover:bg-white hover:text-black text-white font-mono font-bold text-xs uppercase tracking-wider flex items-center gap-2 border border-white/20 transition-all"
              >
                <span>Google Reviews</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
            {REVIEWS_DATA.slice(0, 3).map((rev) => (
              <div
                key={rev.id}
                className="p-5 bg-[#0F0F0F] border border-white/10 space-y-3 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-white/80 mb-2">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-white text-white" />
                    ))}
                  </div>
                  <p className="text-xs text-white/70 leading-relaxed font-light italic">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                  <div>
                    <p className="font-bold text-white uppercase">{rev.name}</p>
                    <p className="text-[10px] text-white/50">{rev.location}</p>
                  </div>
                  <span className="text-[9px] text-white/60 bg-white/5 px-2 py-0.5 border border-white/10 uppercase tracking-widest">
                    VERIFIED
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ PREVIEW - GEOMETRIC */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-2 border-b border-white/10 pb-4">
          <span className="text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-white/50 block">
            KNOWLEDGE BASE // INQUIRIES
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight uppercase font-sans">
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm text-white/60 font-light">
            Quick answers regarding WhatsApp delivery, prescriptions, and timings.
          </p>
        </div>

        <div className="space-y-3">
          {featuredFaqs.map((faq, idx) => (
            <div
              key={faq.id}
              className="p-5 bg-[#141414] border border-white/15 space-y-2"
            >
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-white/40">0{idx + 1} //</span>
                <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wide">
                  {faq.question}
                </h3>
              </div>
              <p className="text-xs text-white/60 leading-relaxed font-light pl-6">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center pt-2">
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-white hover:text-white/70 uppercase tracking-wider"
          >
            Have more questions? Contact our pharmacist →
          </Link>
        </div>
      </section>

      {/* 8. LATEST HEALTH TIPS PREVIEW - GEOMETRIC */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-white/50 block">
              CLINICAL ADVISORIES // WELLNESS
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight uppercase font-sans mt-1">
              Latest Health &amp; Medicine Tips
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HEALTH_TIPS_DATA.map((tip) => (
            <div
              key={tip.id}
              className="p-6 bg-[#141414] border border-white/15 space-y-3 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-[10px] font-mono text-white/50 mb-2">
                  <span className="font-bold text-white uppercase tracking-wider">{tip.category}</span>
                  <span>{tip.readTime}</span>
                </div>
                <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider">{tip.title}</h3>
                <p className="text-xs text-white/60 leading-relaxed mt-2 font-light">
                  {tip.summary}
                </p>
              </div>

              <div className="pt-3 border-t border-white/10 text-[11px] text-white/50 font-mono">
                [NOTE]: <span className="text-white/70 italic">{tip.pharmacistNote}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. QUICK CTA & NEWSLETTER - GEOMETRIC */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 bg-[#141414] border border-white/20 text-white grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative">
          <span className="absolute -top-1 -left-1 w-3 h-3 border-t border-l border-white/40"></span>
          <span className="absolute -bottom-1 -right-1 w-3 h-3 border-b border-r border-white/40"></span>

          <div className="lg:col-span-7 space-y-3">
            <span className="px-2.5 py-1 text-[10px] font-mono font-bold bg-white/10 text-white uppercase tracking-[0.2em] border border-white/15 inline-block">
              INSTANT PRESCRIPTION DISPATCH
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight uppercase font-sans">
              Order Medicines via WhatsApp in 1 Minute
            </h2>
            <p className="text-xs sm:text-sm text-white/70 max-w-xl font-light">
              Snap a picture of your prescription and send it directly to our licensed pharmacist at Blue Medix. Same-day delivery right at your doorstep in Patna.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onOpenOrderModal()}
                className="px-6 py-3.5 bg-white text-black hover:bg-white/90 font-mono font-bold text-xs uppercase tracking-wider transition-all cursor-pointer border border-white"
              >
                Send Prescription on WhatsApp
              </button>
              <a
                href={`tel:${BUSINESS_CONFIG.phoneRaw}`}
                className="px-5 py-3.5 bg-[#1A1A1A] hover:bg-white/10 text-white font-mono font-bold text-xs uppercase tracking-wider border border-white/20 transition-all flex items-center gap-2"
              >
                <Phone className="w-3.5 h-3.5" /> Call: {BUSINESS_CONFIG.phone}
              </a>
            </div>
          </div>

          {/* Newsletter Form */}
          <div className="lg:col-span-5 p-6 bg-[#0F0F0F] border border-white/15 space-y-3">
            <h3 className="text-sm font-mono font-bold text-white flex items-center gap-2 uppercase tracking-wider">
              <Mail className="w-4 h-4 text-white/70" />
              Subscribe for Health Alerts
            </h3>
            <p className="text-xs text-white/50 font-light">
              Get seasonal wellness alerts, preventive medical guides, and local stock alerts.
            </p>

            {newsletterSubscribed ? (
              <div className="p-3 bg-white/10 border border-white/20 text-white text-xs font-mono font-bold text-center uppercase tracking-wider">
                ✓ Thank you! You are subscribed to health alerts.
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="space-y-2">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  required
                  className="w-full px-3.5 py-2.5 bg-[#1A1A1A] text-white border border-white/20 text-xs placeholder:text-white/40 outline-none focus:border-white font-mono"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 bg-white hover:bg-white/90 text-black font-mono font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer border border-white"
                >
                  Subscribe to Updates
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
