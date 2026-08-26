import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Award,
  HeartHandshake,
  Target,
  Eye,
  Sparkles,
  ThermometerSnowflake,
  CheckCircle2,
  Clock,
  Phone,
  MessageSquare,
  Building2,
  UserCheck,
  Stethoscope
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/businessConfig';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useSEO } from '../hooks/useSEO';

interface AboutProps {
  onOpenOrderModal: () => void;
}

export default function About({ onOpenOrderModal }: AboutProps) {
  useSEO({
    title: "About Us | Trusted Pharmacy in Marufganj, Patna",
    description: "Learn about Blue Medix Medical Store in Patna. Our history, licensed pharmacists, mission for genuine healthcare, 2-8°C cold-chain storage and community commitment.",
    keywords: "About Blue Medix Medical Store, pharmacy history Patna, trusted chemist Marufganj, licensed drug store Patna",
    canonicalPath: "/about",
    schema: {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "mainEntity": {
        "@type": "Pharmacy",
        "name": BUSINESS_CONFIG.businessName,
        "description": "Leading authentic pharmacy and healthcare provider in Marufganj, Patna with dedicated cold storage and express delivery."
      }
    }
  });

  const timelineEvents = [
    {
      year: "Establishment",
      title: "Founding in Marufganj, Patna",
      description: "Founded on Morcha Road with a single guiding mission: to bring 100% verified, genuine allopathic medicines and healthcare supplies to families in Patna."
    },
    {
      year: "Infrastructure",
      title: "Pharmaceutical Cold-Chain Integration",
      description: "Installed medical-grade 2°C to 8°C continuous refrigeration to safeguard biological drugs, insulin, and critical vaccines against heat degradation."
    },
    {
      year: "Expansion",
      title: "Full Diagnostic Equipment & Surgical Hub",
      description: "Expanded inventory to incorporate digital BP monitors, nebulizers, hospital consumables, and mother-baby wellness ranges with manufacturer warranties."
    },
    {
      year: "Digital Age",
      title: "WhatsApp Express Prescription Delivery & PWA",
      description: "Launched instant WhatsApp medicine ordering and real-time inventory checking for residents across Patna with 1-2 hour doorstep delivery."
    }
  ];

  return (
    <div className="space-y-12 sm:space-y-16 pb-16">
      <Breadcrumbs items={[{ name: "About Us" }]} />

      {/* Hero Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 bg-[#141414] border border-white/20 text-white relative">
          <span className="absolute -top-1 -left-1 w-3 h-3 border-t border-l border-white/50"></span>
          <span className="absolute -bottom-1 -right-1 w-3 h-3 border-b border-r border-white/50"></span>

          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#1A1A1A] border border-white/20 text-white/80 text-[10px] font-mono uppercase tracking-[0.2em]">
              <ShieldCheck className="w-3 h-3 text-white" /> ESTABLISHED COMMUNITY CHEMIST
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight uppercase font-sans">
              About Blue Medix Medical Store
            </h1>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-light">
              Serving the people of Marufganj, Morcha Road, Mathani Tal, and Patna with uncompromising authenticity, transparent pricing, and round-the-clock healthcare support.
            </p>
          </div>
        </div>
      </section>

      {/* Story & Store Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-white/50 block">
              ORIGINS // QUALITY COMMITMENT
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight uppercase font-sans">
              Dedicated to Safeguarding Community Health
            </h2>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-light">
              At Blue Medix Medical Store, we recognize that when a patient requires medication, speed and authenticity are non-negotiable. Situated in the vibrant commercial hub of Marufganj, Patna, our pharmacy operates under rigorous pharmaceutical standards.
            </p>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-light">
              Every strip of medicine, bottle of syrup, and surgical dressing in our store is logged with its batch code, expiry date, and manufacturer certification. We bridge the gap between busy patients and critical pharmaceuticals through direct WhatsApp delivery and knowledgeable in-person consultations.
            </p>

            <div className="grid grid-cols-2 gap-px bg-white/10 border border-white/10 font-mono">
              <div className="p-4 bg-[#141414]">
                <p className="text-2xl font-bold text-white">3000+</p>
                <p className="text-[10px] text-white/50 uppercase tracking-widest mt-0.5">Active Inventory</p>
              </div>
              <div className="p-4 bg-[#141414]">
                <p className="text-2xl font-bold text-white">100%</p>
                <p className="text-[10px] text-white/50 uppercase tracking-widest mt-0.5">Corporate Sourced</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-1 bg-[#141414] border border-white/15">
                <img
                  src="https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=600&q=80"
                  alt="Organized Medicine Shelves at Blue Medix"
                  className="object-cover h-48 sm:h-60 w-full grayscale contrast-125 brightness-90"
                  loading="lazy"
                />
              </div>
              <div className="p-1 bg-[#141414] border border-white/15">
                <img
                  src="https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&w=600&q=80"
                  alt="Pharmacist Consultation Counter"
                  className="object-cover h-48 sm:h-60 w-full grayscale contrast-125 brightness-90"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="p-4 bg-[#141414] border border-white/15 flex items-center gap-3 font-mono">
              <Building2 className="w-6 h-6 text-white/70 shrink-0" />
              <div>
                <p className="text-[11px] font-bold text-white uppercase tracking-wider">Store Facility Address</p>
                <p className="text-xs text-white/60 font-light">{BUSINESS_CONFIG.address.full}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Core Values */}
      <section className="bg-[#0A0A0A] py-16 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-white/50 block">
              PRINCIPLES // CORE ETHOS
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight uppercase font-sans">
              Mission, Vision &amp; Core Values
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-8 bg-[#141414] border border-white/15 space-y-3">
              <div className="w-10 h-10 bg-[#1A1A1A] border border-white/20 text-white flex items-center justify-center">
                <Target className="w-5 h-5 text-white/80" />
              </div>
              <h3 className="text-base font-mono font-bold text-white uppercase tracking-wider">Our Mission</h3>
              <p className="text-xs text-white/60 leading-relaxed font-light">
                To provide swift, affordable, and 100% authentic medicines and healthcare essentials to every household in Patna with compassionate customer service.
              </p>
            </div>

            <div className="p-8 bg-[#141414] border border-white/15 space-y-3">
              <div className="w-10 h-10 bg-[#1A1A1A] border border-white/20 text-white flex items-center justify-center">
                <Eye className="w-5 h-5 text-white/80" />
              </div>
              <h3 className="text-base font-mono font-bold text-white uppercase tracking-wider">Our Vision</h3>
              <p className="text-xs text-white/60 leading-relaxed font-light">
                To be Patna&apos;s benchmark digital and physical retail pharmacy, renowned for clinical integrity, zero stock-outs of critical drugs, and instant patient responsiveness.
              </p>
            </div>

            <div className="p-8 bg-[#141414] border border-white/15 space-y-3">
              <div className="w-10 h-10 bg-[#1A1A1A] border border-white/20 text-white flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white/80" />
              </div>
              <h3 className="text-base font-mono font-bold text-white uppercase tracking-wider">Our Values</h3>
              <p className="text-xs text-white/60 leading-relaxed font-light">
                Honesty in pricing, relentless adherence to cold-chain preservation, patient empathy, and strict adherence to Indian Pharmacy regulations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Owner / Lead Pharmacist Message */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 bg-[#141414] border border-white/15 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative">
          <span className="absolute -top-1 -left-1 w-3 h-3 border-t border-l border-white/40"></span>
          <span className="absolute -bottom-1 -right-1 w-3 h-3 border-b border-r border-white/40"></span>

          <div className="lg:col-span-4 flex flex-col items-center text-center space-y-3">
            <div className="w-20 h-20 bg-[#1A1A1A] border border-white/20 flex items-center justify-center text-white">
              <Stethoscope className="w-10 h-10 text-white/80" />
            </div>
            <div>
              <h4 className="text-sm font-mono font-bold text-white uppercase tracking-wider">Chief Pharmacist</h4>
              <p className="text-xs text-white/60 font-mono">Registered Chemist (D.Pharm / B.Pharm)</p>
              <p className="text-[10px] text-white/40 font-mono uppercase tracking-widest mt-0.5">Blue Medix Medical Store</p>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-4">
            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-white/50 block">
              CLINICAL NOTE // LEAD PHARMACIST DESK
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white uppercase font-sans">
              &ldquo;Your Well-Being is Our Sacred Responsibility&rdquo;
            </h3>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-light italic">
              &ldquo;When a family member is unwell, worrying about whether a medicine is genuine or having to run from one medical shop to another across Patna is distressing. At Blue Medix, we promise three things: 100% authentic medicine batches, fair prices, and direct availability on WhatsApp. When you reach out to us, you are speaking directly to a trained healthcare professional who cares.&rdquo;
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={onOpenOrderModal}
                className="px-5 py-2.5 bg-white text-black hover:bg-white/90 font-mono font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer border border-white"
              >
                <MessageSquare className="w-3.5 h-3.5" /> Consult on WhatsApp
              </button>
              <a
                href={`tel:${BUSINESS_CONFIG.phoneRaw}`}
                className="px-4 py-2.5 bg-[#1A1A1A] hover:bg-white/10 text-white font-mono text-xs uppercase tracking-wider border border-white/20 transition-colors flex items-center gap-2"
              >
                <Phone className="w-3.5 h-3.5 text-white/70" /> Call: {BUSINESS_CONFIG.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Business Timeline */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2 border-b border-white/10 pb-4">
          <span className="text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-white/50 block">
            CHRONOLOGY // MILESTONES
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight uppercase font-sans">
            Our Business Evolution
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {timelineEvents.map((evt, idx) => (
            <div
              key={idx}
              className="p-6 bg-[#141414] border border-white/15 space-y-3 relative"
            >
              <span className="px-2 py-0.5 text-[9px] font-mono font-bold bg-white/10 text-white uppercase tracking-widest border border-white/15 inline-block">
                {evt.year}
              </span>
              <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wide">{evt.title}</h3>
              <p className="text-xs text-white/60 leading-relaxed font-light">
                {evt.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Licensing & Compliance Certifications */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 bg-[#141414] border border-white/20 text-white space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <h3 className="text-base font-mono font-bold text-white flex items-center gap-2 uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-white" />
                Statutory Licenses &amp; Regulatory Compliance
              </h3>
              <p className="text-xs text-white/50 font-light mt-0.5">
                Blue Medix Medical Store operates in strict accordance with the Drugs and Cosmetics Act of India.
              </p>
            </div>
            <span className="px-2.5 py-1 text-[10px] font-mono font-bold bg-white/10 text-white border border-white/20 uppercase tracking-widest">
              VERIFIED ACTIVE
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
            <div className="p-4 bg-[#0F0F0F] border border-white/10">
              <span className="text-white/40 block text-[10px] uppercase tracking-wider">Retail Drug License (DL):</span>
              <span className="text-white font-bold text-sm block mt-1">
                {BUSINESS_CONFIG.licenseInfo.dlNumber}
              </span>
              <span className="text-[10px] text-white/50 mt-1 block">Govt. of Bihar Drug Control</span>
            </div>

            <div className="p-4 bg-[#0F0F0F] border border-white/10">
              <span className="text-white/40 block text-[10px] uppercase tracking-wider">GST Identification Number:</span>
              <span className="text-white font-bold text-sm block mt-1">
                {BUSINESS_CONFIG.licenseInfo.gstNumber}
              </span>
              <span className="text-[10px] text-white/50 mt-1 block">Commercial Taxes Dept, Bihar</span>
            </div>

            <div className="p-4 bg-[#0F0F0F] border border-white/10">
              <span className="text-white/40 block text-[10px] uppercase tracking-wider">FSSAI Nutrition License:</span>
              <span className="text-white font-bold text-sm block mt-1">
                {BUSINESS_CONFIG.licenseInfo.fssaiNumber}
              </span>
              <span className="text-[10px] text-white/50 mt-1 block">Food Safety &amp; Standards Authority</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
