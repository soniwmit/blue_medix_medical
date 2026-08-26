import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Navigation,
  MessageSquare,
  Send,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Building,
  HelpCircle,
  ExternalLink
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/businessConfig';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useSEO } from '../hooks/useSEO';

interface ContactProps {
  onOpenOrderModal: () => void;
}

export default function Contact({ onOpenOrderModal }: ContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'Medicine Availability Inquiry',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useSEO({
    title: "Contact & Location | Blue Medix Morcha Rd Marufganj Patna",
    description: "Contact Blue Medix Medical Store in Patna. Call +91 9264448416, WhatsApp order medicines, get Google Map driving directions to Morcha Rd, Mathani Tal, Marufganj.",
    keywords: "Contact Blue Medix Medical Store, chemist number Patna, medical store Marufganj Patna address, pharmacy contact Patna 800008",
    canonicalPath: "/contact",
    schema: {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      "mainEntity": {
        "@type": "Pharmacy",
        "name": BUSINESS_CONFIG.businessName,
        "telephone": BUSINESS_CONFIG.phone,
        "email": BUSINESS_CONFIG.email,
        "address": {
          "@type": "PostalAddress",
          "streetAddress": BUSINESS_CONFIG.address.street,
          "addressLocality": BUSINESS_CONFIG.address.city,
          "addressRegion": BUSINESS_CONFIG.address.state,
          "postalCode": BUSINESS_CONFIG.address.pincode,
          "addressCountry": "IN"
        }
      }
    }
  });

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Please enter your name';
    if (!formData.phone.trim() || formData.phone.length < 10) errs.phone = 'Please enter a valid 10-digit phone number';
    if (!formData.message.trim()) errs.message = 'Please enter your message or question';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Send via WhatsApp
    const text = encodeURIComponent(
      `*Hello ${BUSINESS_CONFIG.businessName}* 🏥\n*New Contact Form Message:*\n👤 *Name:* ${formData.name.trim()}\n📞 *Phone:* ${formData.phone.trim()}\n✉️ *Email:* ${formData.email.trim() || 'N/A'}\n📌 *Subject:* ${formData.subject}\n💬 *Message:* ${formData.message.trim()}`
    );

    window.open(`https://wa.me/${BUSINESS_CONFIG.whatsappRaw}?text=${text}`, '_blank');
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        phone: '',
        email: '',
        subject: 'Medicine Availability Inquiry',
        message: ''
      });
    }, 4000);
  };

  return (
    <div className="space-y-12 sm:space-y-16 pb-16">
      <Breadcrumbs items={[{ name: "Contact & Store Directions" }]} />

      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 bg-[#141414] border border-white/20 text-white relative">
          <span className="absolute -top-1 -left-1 w-3 h-3 border-t border-l border-white/50"></span>
          <span className="absolute -bottom-1 -right-1 w-3 h-3 border-b border-r border-white/50"></span>

          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#1A1A1A] border border-white/20 text-white/80 text-[10px] font-mono uppercase tracking-[0.2em]">
              <MapPin className="w-3 h-3 text-white" /> DIRECT DISPATCH &amp; COUNTER
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight uppercase font-sans">
              Contact &amp; Store Directions
            </h1>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-light">
              Reach our licensed pharmacists via WhatsApp, direct phone call, or visit our physical counter in Marufganj, Patna.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Cards & Quick Direct Actions */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1: Phone */}
          <div className="p-6 bg-[#141414] border border-white/15 space-y-4 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="w-10 h-10 bg-[#1A1A1A] border border-white/20 text-white flex items-center justify-center">
                <Phone className="w-4 h-4 text-white/80" />
              </div>
              <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wide">Call Pharmacy</h3>
              <p className="text-xs text-white/50 font-mono">Direct pharmacist line</p>
              <p className="text-sm font-bold font-mono text-white">{BUSINESS_CONFIG.phone}</p>
            </div>
            <a
              href={`tel:${BUSINESS_CONFIG.phoneRaw}`}
              className="w-full py-2.5 px-3 bg-white text-black hover:bg-white/90 font-mono text-xs font-bold uppercase tracking-wider text-center transition-colors border border-white"
            >
              Call Now
            </a>
          </div>

          {/* Card 2: WhatsApp */}
          <div className="p-6 bg-[#141414] border border-white/15 space-y-4 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="w-10 h-10 bg-[#1A1A1A] border border-white/20 text-white flex items-center justify-center">
                <MessageSquare className="w-4 h-4 text-white/80" />
              </div>
              <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wide">WhatsApp Care</h3>
              <p className="text-xs text-white/50 font-mono">Send prescription / orders</p>
              <p className="text-sm font-bold font-mono text-white">{BUSINESS_CONFIG.whatsappNumber}</p>
            </div>
            <button
              onClick={onOpenOrderModal}
              className="w-full py-2.5 px-3 bg-white text-black hover:bg-white/90 font-mono text-xs font-bold uppercase tracking-wider text-center transition-colors cursor-pointer border border-white"
            >
              Chat on WhatsApp
            </button>
          </div>

          {/* Card 3: Store Address */}
          <div className="p-6 bg-[#141414] border border-white/15 space-y-4 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="w-10 h-10 bg-[#1A1A1A] border border-white/20 text-white flex items-center justify-center">
                <MapPin className="w-4 h-4 text-white/80" />
              </div>
              <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wide">Store Address</h3>
              <p className="text-xs text-white/60 font-light leading-snug">
                {BUSINESS_CONFIG.address.street}, {BUSINESS_CONFIG.address.area}, Patna, Bihar 800008
              </p>
            </div>
            <a
              href={BUSINESS_CONFIG.googleMaps.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-3 bg-[#1A1A1A] hover:bg-white/10 text-white border border-white/20 font-mono text-xs font-bold uppercase tracking-wider text-center transition-colors flex items-center justify-center gap-1.5"
            >
              <Navigation className="w-3.5 h-3.5 text-white/70" /> Get Directions
            </a>
          </div>

          {/* Card 4: Store Timings */}
          <div className="p-6 bg-[#141414] border border-white/15 space-y-4 flex flex-col justify-between font-mono">
            <div className="space-y-2">
              <div className="w-10 h-10 bg-[#1A1A1A] border border-white/20 text-white flex items-center justify-center">
                <Clock className="w-4 h-4 text-white/80" />
              </div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wide">Store Timings</h3>
              <p className="text-xs text-white font-bold">{BUSINESS_CONFIG.workingHours.timing}</p>
              <p className="text-[10px] text-white/50 uppercase tracking-widest">{BUSINESS_CONFIG.workingHours.days}</p>
            </div>
            <div className="p-2 bg-[#0F0F0F] border border-white/10 text-white/80 text-[10px] uppercase tracking-widest text-center font-bold">
              24x7 WhatsApp Hotline
            </div>
          </div>
        </div>
      </section>

      {/* Main Grid: Contact Form + Google Maps Embed */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Contact Form */}
          <div className="lg:col-span-6 p-6 sm:p-8 bg-[#141414] border border-white/15 space-y-6">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-white/50 block">
                DIRECT INQUIRY // PHARMACIST DESK
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight uppercase font-sans mt-1">
                Have a Question for Our Pharmacist?
              </h2>
              <p className="text-xs text-white/60 font-light mt-1">
                Fill the form below to initiate an instant verified consultation on WhatsApp.
              </p>
            </div>

            {submitted ? (
              <div className="p-6 bg-[#0F0F0F] border border-white/20 text-center space-y-3 font-mono">
                <CheckCircle2 className="w-8 h-8 text-white mx-auto" />
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">Message Transmitted!</h4>
                <p className="text-xs text-white/60 font-light">
                  Your inquiry is now connected with Blue Medix Medical Store on WhatsApp. We will reply shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs font-mono text-white/80">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label htmlFor="contact-name" className="block uppercase tracking-wider text-[10px] text-white/60 mb-1">
                      Your Full Name <span className="text-white">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Anand Kumar"
                      className={`w-full px-3.5 py-2.5 bg-[#0F0F0F] text-white outline-none border transition-colors ${
                        errors.name ? 'border-red-400' : 'border-white/20 focus:border-white'
                      }`}
                    />
                    {errors.name && <p className="text-red-400 text-[10px] mt-1">{errors.name}</p>}
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="contact-phone" className="block uppercase tracking-wider text-[10px] text-white/60 mb-1">
                      Phone Number <span className="text-white">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. 9876543210"
                      className={`w-full px-3.5 py-2.5 bg-[#0F0F0F] text-white outline-none border transition-colors ${
                        errors.phone ? 'border-red-400' : 'border-white/20 focus:border-white'
                      }`}
                    />
                    {errors.phone && <p className="text-red-400 text-[10px] mt-1">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email */}
                  <div>
                    <label htmlFor="contact-email" className="block uppercase tracking-wider text-[10px] text-white/60 mb-1">
                      Email Address <span className="text-white/40">(Optional)</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="yourname@gmail.com"
                      className="w-full px-3.5 py-2.5 bg-[#0F0F0F] text-white outline-none border border-white/20 focus:border-white transition-colors"
                    />
                  </div>

                  {/* Subject */}
                  <div>
                    <label htmlFor="contact-subject" className="block uppercase tracking-wider text-[10px] text-white/60 mb-1">
                      Subject
                    </label>
                    <select
                      id="contact-subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#0F0F0F] text-white outline-none border border-white/20 focus:border-white transition-colors"
                    >
                      <option value="Medicine Availability Inquiry">Medicine Availability Inquiry</option>
                      <option value="Home Delivery Request">Home Delivery Request</option>
                      <option value="Prescription Verification">Prescription Verification</option>
                      <option value="Medical Equipment & Devices">Medical Equipment &amp; Devices</option>
                      <option value="General Feedback">General Feedback</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="contact-message" className="block uppercase tracking-wider text-[10px] text-white/60 mb-1">
                    Your Message / Required Medicines <span className="text-white">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Type medicine names or your inquiry here..."
                    className={`w-full px-3.5 py-2.5 bg-[#0F0F0F] text-white outline-none border transition-colors ${
                      errors.message ? 'border-red-400' : 'border-white/20 focus:border-white'
                    }`}
                  />
                  {errors.message && <p className="text-red-400 text-[10px] mt-1">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-white text-black hover:bg-white/90 font-bold uppercase tracking-wider text-xs transition-all flex items-center justify-center gap-2 cursor-pointer border border-white"
                >
                  <Send className="w-4 h-4" /> Send Inquiry via WhatsApp
                </button>
              </form>
            )}
          </div>

          {/* Right: Interactive Map & Landmark Guide */}
          <div className="lg:col-span-6 space-y-6">
            <div className="p-6 sm:p-8 bg-[#141414] border border-white/15 space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider">Store Physical Coordinates</h3>
                  <p className="text-xs text-white/50 font-mono">Morcha Rd, Mathani Tal, Marufganj, Patna</p>
                </div>
                <a
                  href={BUSINESS_CONFIG.googleMaps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 bg-[#1A1A1A] hover:bg-white hover:text-black border border-white/20 text-white font-mono text-[10px] uppercase tracking-wider font-bold flex items-center gap-1.5 transition-colors"
                >
                  Open Maps <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* Responsive Embedded Map */}
              <div className="w-full h-72 sm:h-80 border border-white/20 relative bg-black p-1">
                <iframe
                  title="Blue Medix Medical Store Google Maps Location"
                  src={BUSINESS_CONFIG.googleMaps.embedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                />
              </div>

              {/* Nearby Landmarks & Driving Guidance */}
              <div className="space-y-2 pt-2 text-xs font-mono text-white/60">
                <p className="font-bold text-white uppercase tracking-wider">Nearby Landmarks &amp; Access:</p>
                <ul className="space-y-1 list-disc list-inside font-light">
                  <li>Located right near <strong className="text-white">Mathani Tal</strong> on <strong className="text-white">Morcha Road</strong>.</li>
                  <li>In close vicinity to the historic <strong className="text-white">Marufganj Mandi</strong> in Patna City.</li>
                  <li>Easily accessible by two-wheelers, cars, and e-rickshaws with convenient roadside parking.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
