import React, { useState } from 'react';
import {
  Pill,
  Stethoscope,
  Activity,
  ShieldPlus,
  HeartHandshake,
  Sparkles,
  Users,
  Leaf,
  CheckCircle2,
  Phone,
  MessageSquare,
  ArrowRight,
  Search
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/businessConfig';
import { SERVICES_DATA, ServiceCategory } from '../data/servicesData';
import { MedicineStockChecker } from '../components/MedicineStockChecker';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useSEO } from '../hooks/useSEO';

interface ServicesProps {
  onOpenOrderModal: (medicineName?: string) => void;
}

export default function Services({ onOpenOrderModal }: ServicesProps) {
  const [selectedService, setSelectedService] = useState<string | null>(null);

  useSEO({
    title: "Pharmacy Services & Live Medicine Stock Checker Patna",
    description: "Explore complete pharmacy services at Blue Medix Patna: Prescription Medicines, OTC drugs, BP monitors, nebulizers, surgical supplies, baby care & real-time medicine stock checker.",
    keywords: "pharmacy services Patna, medicine stock checker Marufganj, prescription drugs delivery Patna, surgical items Patna, buy health devices Patna",
    canonicalPath: "/services",
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalBusiness",
      "name": `${BUSINESS_CONFIG.businessName} - Healthcare Services`,
      "description": "Comprehensive retail pharmacy and prescription dispensing services in Marufganj, Patna with real-time stock verification."
    }
  });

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
      case 'Users':
        return <Users className="w-6 h-6" />;
      case 'Leaf':
        return <Leaf className="w-6 h-6" />;
      case 'Sparkles':
      default:
        return <Sparkles className="w-6 h-6" />;
    }
  };

  return (
    <div className="space-y-12 sm:space-y-16 pb-16">
      <Breadcrumbs items={[{ name: "Services & Stock Checker" }]} />

      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 bg-[#141414] border border-white/20 text-white relative">
          <span className="absolute -top-1 -left-1 w-3 h-3 border-t border-l border-white/50"></span>
          <span className="absolute -bottom-1 -right-1 w-3 h-3 border-b border-r border-white/50"></span>

          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#1A1A1A] border border-white/20 text-white/80 text-[10px] font-mono uppercase tracking-[0.2em]">
              <Sparkles className="w-3 h-3 text-white" /> COMPLETE HEALTHCARE CATALOG
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight uppercase font-sans">
              Pharmacy Services &amp; Products
            </h1>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-light">
              From verified prescription medications and life-saving cold-chain biologics to digital diagnostic devices and mother-baby care, discover our complete catalog of certified healthcare offerings.
            </p>
          </div>
        </div>
      </section>

      {/* EXCLUSIVE FEATURE: MEDICINE STOCK CHECKER */}
      <section id="stock-checker" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MedicineStockChecker onOrderMedicine={(med) => onOpenOrderModal(med)} />
      </section>

      {/* Complete Category-Wise Services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2 border-b border-white/10 pb-4">
          <span className="text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-white/50 block">
            DEPARTMENTS // SPECIALTIES
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight uppercase font-sans">
            Our Core Pharmacy Departments
          </h2>
          <p className="text-xs sm:text-sm text-white/60 font-light">
            Detailed department specifications, safety protocols, and fast ordering actions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES_DATA.map((service, idx) => (
            <div
              key={service.id}
              className="p-6 sm:p-8 bg-[#141414] border border-white/15 space-y-5 hover:border-white/40 transition-all flex flex-col justify-between relative"
            >
              <span className="absolute top-3 right-3 text-[10px] font-mono text-white/30">
                0{idx + 1} //
              </span>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 bg-[#1A1A1A] border border-white/20 text-white flex items-center justify-center">
                    {getServiceIcon(service.iconName)}
                  </div>
                  <span className="px-2 py-0.5 text-[10px] font-mono uppercase tracking-widest bg-white/10 text-white/70 border border-white/15">
                    {service.badge}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-mono font-bold text-white uppercase tracking-wider">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/60 mt-2 leading-relaxed font-light">
                    {service.fullDesc}
                  </p>
                </div>

                {/* Offerings list */}
                <div className="space-y-2 pt-2">
                  <p className="text-[11px] font-mono font-bold text-white/50 uppercase tracking-widest">
                    Available Items &amp; Sub-Categories:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-white/60">
                    {service.items.map((item, i) => (
                      <div key={i} className="flex items-center gap-1.5">
                        <span className="w-1 h-1 bg-white/60 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quality / Service Features */}
                <div className="p-3.5 bg-[#0F0F0F] border border-white/10 space-y-1.5 text-xs font-mono text-white/70">
                  {service.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-white/60 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Service Action */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <button
                  onClick={() => onOpenOrderModal(service.title)}
                  className="px-5 py-2.5 bg-white text-black hover:bg-white/90 text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer border border-white"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>{service.actionText}</span>
                </button>

                <a
                  href={`tel:${BUSINESS_CONFIG.phoneRaw}`}
                  className="text-xs font-mono text-white/60 hover:text-white flex items-center gap-1 uppercase tracking-wider"
                >
                  <Phone className="w-3 h-3 text-white/60" />
                  Inquire by Phone
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Prescription Dispensing Safety Notice */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-6 sm:p-8 bg-[#141414] border border-white/20 text-white flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="w-10 h-10 bg-[#1A1A1A] border border-white/20 text-white flex items-center justify-center shrink-0">
            <Pill className="w-5 h-5" />
          </div>
          <div className="space-y-1 text-xs font-light">
            <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
              [NOTICE] Prescription Dispensing Regulation
            </h4>
            <p className="text-white/60 leading-relaxed">
              Schedule H and H1 medications (including antibiotics, anti-hypertensives, and anti-diabetic formulations) will only be dispensed upon verification of a valid doctor prescription. You can upload your prescription directly on WhatsApp or present it in person at our Marufganj counter.
            </p>
          </div>
          <button
            onClick={() => onOpenOrderModal()}
            className="sm:ml-auto shrink-0 px-4 py-2.5 bg-white text-black hover:bg-white/90 font-mono font-bold text-xs uppercase tracking-wider cursor-pointer border border-white"
          >
            Upload Rx
          </button>
        </div>
      </section>
    </div>
  );
}
