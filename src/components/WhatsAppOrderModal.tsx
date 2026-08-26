import React, { useState } from 'react';
import { X, Phone, MessageSquare, Upload, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/businessConfig';

interface WhatsAppOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMedicineName?: string;
}

export function WhatsAppOrderModal({ isOpen, onClose, initialMedicineName = '' }: WhatsAppOrderModalProps) {
  const [formData, setFormData] = useState({
    customerName: '',
    phone: '',
    email: '',
    address: '',
    medicineName: initialMedicineName,
    hasPrescription: 'Yes',
    prescriptionFileName: '',
    preferredTime: 'As soon as possible (1-2 hours)',
    message: ''
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Sync if initialMedicineName changes
  React.useEffect(() => {
    if (initialMedicineName) {
      setFormData((prev) => ({ ...prev, medicineName: initialMedicineName }));
    }
  }, [initialMedicineName]);

  if (!isOpen) return null;

  const validate = () => {
    const errors: Record<string, string> = {};
    if (!formData.customerName.trim()) {
      errors.customerName = 'Please enter your full name';
    }
    if (!formData.phone.trim() || formData.phone.length < 10) {
      errors.phone = 'Please enter a valid 10-digit phone number';
    }
    if (!formData.medicineName.trim() && formData.hasPrescription !== 'Yes') {
      errors.medicineName = 'Please enter required medicine name(s)';
    }
    if (!formData.address.trim()) {
      errors.address = 'Please enter your delivery address in Patna';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData((prev) => ({
        ...prev,
        prescriptionFileName: e.target.files![0].name,
        hasPrescription: 'Yes'
      }));
    }
  };

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Construct formatted WhatsApp message
    const lines = [
      `*Hello ${BUSINESS_CONFIG.businessName}* 🏥`,
      `*New Medicine Order Request*`,
      `---------------------------------`,
      `👤 *Customer Name:* ${formData.customerName.trim()}`,
      `📞 *Phone:* ${formData.phone.trim()}`,
      formData.email.trim() ? `✉️ *Email:* ${formData.email.trim()}` : null,
      `💊 *Medicine Required:* ${formData.medicineName.trim() || 'Refer to attached Prescription Photo'}`,
      `📍 *Delivery Address:* ${formData.address.trim()}`,
      `📋 *Doctor Prescription:* ${formData.hasPrescription}${formData.prescriptionFileName ? ` (File: ${formData.prescriptionFileName})` : ''}`,
      `⏰ *Preferred Delivery Time:* ${formData.preferredTime}`,
      formData.message.trim() ? `📝 *Notes/Instructions:* ${formData.message.trim()}` : null,
      `---------------------------------`,
      `_Sent via Blue Medix Online Portal_`
    ].filter(Boolean);

    const messageText = encodeURIComponent(lines.join('\n'));
    const whatsappUrl = `https://wa.me/${BUSINESS_CONFIG.whatsappRaw}?text=${messageText}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-xl bg-[#141414] border border-white/20 shadow-2xl overflow-hidden my-6">
        <span className="absolute -top-1 -left-1 w-3 h-3 border-t border-l border-white/50"></span>
        <span className="absolute -bottom-1 -right-1 w-3 h-3 border-b border-r border-white/50"></span>

        {/* Modal Header */}
        <div className="bg-[#0A0A0A] border-b border-white/15 px-6 py-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#1A1A1A] border border-white/20 flex items-center justify-center text-white">
              <MessageSquare className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/50">DIRECT DISPATCH PROTOCOL</div>
              <h3 className="text-base font-bold uppercase tracking-wider font-sans">WhatsApp Medicine Order</h3>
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

        {/* Form Body */}
        <form onSubmit={handleSendWhatsApp} className="p-6 space-y-4 text-xs font-mono text-white/80">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Customer Name */}
            <div>
              <label htmlFor="modal-customer-name" className="block uppercase tracking-wider text-[10px] text-white/60 mb-1">
                Customer Name <span className="text-white">*</span>
              </label>
              <input
                id="modal-customer-name"
                type="text"
                value={formData.customerName}
                onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                placeholder="e.g. Ramesh Sharma"
                className={`w-full px-3.5 py-2.5 bg-[#0F0F0F] text-white outline-none border transition-all ${
                  formErrors.customerName ? 'border-red-400' : 'border-white/20 focus:border-white'
                }`}
              />
              {formErrors.customerName && (
                <p className="text-[10px] text-red-400 mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {formErrors.customerName}
                </p>
              )}
            </div>

            {/* Phone Number */}
            <div>
              <label htmlFor="modal-customer-phone" className="block uppercase tracking-wider text-[10px] text-white/60 mb-1">
                Mobile Number <span className="text-white">*</span>
              </label>
              <input
                id="modal-customer-phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="e.g. 9876543210"
                className={`w-full px-3.5 py-2.5 bg-[#0F0F0F] text-white outline-none border transition-all ${
                  formErrors.phone ? 'border-red-400' : 'border-white/20 focus:border-white'
                }`}
              />
              {formErrors.phone && (
                <p className="text-[10px] text-red-400 mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {formErrors.phone}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Email (Optional) */}
            <div>
              <label htmlFor="modal-customer-email" className="block uppercase tracking-wider text-[10px] text-white/60 mb-1">
                Email Address <span className="text-white/40">(Optional)</span>
              </label>
              <input
                id="modal-customer-email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="e.g. yourname@gmail.com"
                className="w-full px-3.5 py-2.5 bg-[#0F0F0F] text-white outline-none border border-white/20 focus:border-white transition-all"
              />
            </div>

            {/* Preferred Delivery Time */}
            <div>
              <label htmlFor="modal-delivery-time" className="block uppercase tracking-wider text-[10px] text-white/60 mb-1">
                Preferred Delivery Time
              </label>
              <select
                id="modal-delivery-time"
                value={formData.preferredTime}
                onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#0F0F0F] text-white outline-none border border-white/20 focus:border-white transition-all"
              >
                <option value="Immediate Express (1-2 Hours)">Immediate Express (1-2 Hours)</option>
                <option value="Today Evening (6:00 PM - 9:00 PM)">Today Evening (6:00 PM - 9:00 PM)</option>
                <option value="Tomorrow Morning (9:00 AM - 12:00 PM)">Tomorrow Morning (9:00 AM - 12:00 PM)</option>
                <option value="Self Store Pickup (Ready in 20 mins)">Self Store Pickup (Ready in 20 mins)</option>
              </select>
            </div>
          </div>

          {/* Delivery Address */}
          <div>
            <label htmlFor="modal-customer-address" className="block uppercase tracking-wider text-[10px] text-white/60 mb-1">
              Delivery Address in Patna <span className="text-white">*</span>
            </label>
            <input
              id="modal-customer-address"
              type="text"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              placeholder="House/Flat No, Landmark, Area (e.g., Near Marufganj Mandi, Patna)"
              className={`w-full px-3.5 py-2.5 bg-[#0F0F0F] text-white outline-none border transition-all ${
                formErrors.address ? 'border-red-400' : 'border-white/20 focus:border-white'
              }`}
            />
            {formErrors.address && (
              <p className="text-[10px] text-red-400 mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {formErrors.address}
              </p>
            )}
          </div>

          {/* Medicine Name(s) */}
          <div>
            <label htmlFor="modal-medicine-name" className="block uppercase tracking-wider text-[10px] text-white/60 mb-1">
              Medicine Names &amp; Quantities
            </label>
            <textarea
              id="modal-medicine-name"
              rows={2}
              value={formData.medicineName}
              onChange={(e) => setFormData({ ...formData, medicineName: e.target.value })}
              placeholder="e.g. Dolo 650 (1 strip), Augmentin 625 (1 strip), Volini Gel (1 tube)"
              className={`w-full px-3.5 py-2 bg-[#0F0F0F] text-white outline-none border transition-all ${
                formErrors.medicineName ? 'border-red-400' : 'border-white/20 focus:border-white'
              }`}
            />
            {formErrors.medicineName && (
              <p className="text-[10px] text-red-400 mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {formErrors.medicineName}
              </p>
            )}
          </div>

          {/* Prescription Upload & Toggle */}
          <div className="p-3.5 bg-[#0F0F0F] border border-white/15">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
              <label className="text-[10px] uppercase tracking-wider text-white/70 font-bold">
                Doctor&apos;s Prescription
              </label>
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-1.5 text-xs cursor-pointer">
                  <input
                    type="radio"
                    name="hasPrescription"
                    value="Yes"
                    checked={formData.hasPrescription === 'Yes'}
                    onChange={(e) => setFormData({ ...formData, hasPrescription: e.target.value })}
                    className="accent-white"
                  />
                  <span>Yes (Rx)</span>
                </label>
                <label className="flex items-center gap-1.5 text-xs cursor-pointer">
                  <input
                    type="radio"
                    name="hasPrescription"
                    value="No (OTC Only)"
                    checked={formData.hasPrescription === 'No (OTC Only)'}
                    onChange={(e) => setFormData({ ...formData, hasPrescription: e.target.value })}
                    className="accent-white"
                  />
                  <span>No (OTC)</span>
                </label>
              </div>
            </div>

            {formData.hasPrescription === 'Yes' && (
              <div className="mt-2 pt-2 border-t border-white/10">
                <label className="flex items-center gap-2 px-3 py-2 border border-dashed border-white/30 bg-[#141414] cursor-pointer hover:bg-white/5 transition-colors">
                  <Upload className="w-4 h-4 text-white/70" />
                  <span className="text-[11px] text-white/80">
                    {formData.prescriptionFileName
                      ? `Selected: ${formData.prescriptionFileName}`
                      : 'Attach Prescription Photo (or send directly via WhatsApp)'}
                  </span>
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
              </div>
            )}
          </div>

          {/* Notes / Special Instructions */}
          <div>
            <label htmlFor="modal-notes" className="block uppercase tracking-wider text-[10px] text-white/60 mb-1">
              Notes or Special Instructions (Optional)
            </label>
            <input
              id="modal-notes"
              type="text"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="e.g. Ring the bell twice, need specific brand only"
              className="w-full px-3.5 py-2 bg-[#0F0F0F] text-white outline-none border border-white/20 focus:border-white transition-all text-xs"
            />
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
            <button
              type="submit"
              className="w-full sm:flex-1 py-3 px-5 bg-white text-black hover:bg-white/90 font-bold uppercase tracking-wider text-xs flex items-center justify-center gap-2 transition-all cursor-pointer border border-white"
            >
              <MessageSquare className="w-4 h-4" />
              Send via WhatsApp
            </button>

            <a
              href={`tel:${BUSINESS_CONFIG.phoneRaw}`}
              className="w-full sm:w-auto py-3 px-5 bg-[#1A1A1A] hover:bg-white/10 text-white font-bold uppercase tracking-wider text-xs flex items-center justify-center gap-2 border border-white/20 transition-colors"
            >
              <Phone className="w-4 h-4 text-white" />
              Call Now
            </a>
          </div>

          <p className="text-[10px] text-center text-white/40 uppercase tracking-widest pt-1">
            🔒 Regulated pharmacy protocol. Patient confidentiality guaranteed.
          </p>
        </form>
      </div>
    </div>
  );
}
