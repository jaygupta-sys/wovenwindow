'use client';

import React, { useState, useEffect } from 'react';
import { Calendar, PhoneCall, Sparkles, CheckCircle, ArrowRight, X } from 'lucide-react';

interface ConsultationBannerProps {
  isOpenModal?: boolean;
  onCloseModal?: () => void;
}

export default function ConsultationBanner({
  isOpenModal = false,
  onCloseModal,
}: ConsultationBannerProps) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: 'Jalandhar',
    projectType: 'Floor-to-Ceiling Drapery',
    notes: '',
  });

  // Lock background scroll when modal is open
  useEffect(() => {
    if (isOpenModal) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isOpenModal]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const content = (
    <div className="bg-[#14110e] border border-[#2d241a] rounded-3xl p-6 sm:p-10 md:p-12 shadow-2xl relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#c5a880]/5 rounded-full blur-3xl pointer-events-none" />

      {submitted ? (
        <div className="text-center py-10 space-y-4">
          <div className="w-16 h-16 rounded-full bg-[#1c2e22] text-[#6ece8a] flex items-center justify-center mx-auto mb-3">
            <CheckCircle className="w-8 h-8" />
          </div>
          <h3 className="font-serif text-3xl text-[#faf7f2]">
            Consultation Request Confirmed
          </h3>
          <p className="text-sm text-[#b8ab9a] max-w-md mx-auto leading-relaxed">
            Thank you, <strong className="text-white">{formData.name}</strong>. A Senior Atelier Draper from Woven Window will contact you at <strong className="text-white">{formData.phone}</strong> within 4 business hours to arrange the on-site fabric measurements.
          </p>
          <div className="pt-2">
            <a
              href="https://wa.me/919914893166?text=Hi%20Woven%20Window,%20I%20have%20submitted%20a%20consultation%20request."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-medium uppercase tracking-wider transition-colors"
            >
              <span>Instant Chat on WhatsApp (+91 99148 93166)</span>
            </a>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2 text-[#c5a880] text-xs uppercase tracking-[0.25em]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Personalized Atelier Service</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#faf7f2] font-normal tracking-wide leading-tight">
              Book an In-Home Master Draper Consultation
            </h2>
            <p className="text-sm text-[#b0a190] leading-relaxed">
              Our master drapers bring 200+ physical fabric headers, laser measurement tools, 
              and light-fall analysis directly to your residence across Jalandhar, Punjab, and major cities.
            </p>

            {/* Direct Call / WhatsApp quick connect pill */}
            <div className="pt-1 flex flex-wrap items-center gap-3">
              <a
                href="tel:+919914893166"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#c5a880]/40 text-[#c5a880] text-xs tracking-wider hover:bg-[#c5a880]/10 transition-colors"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Call +91 99148 93166</span>
              </a>
              <a
                href="https://wa.me/919914893166?text=Hi%20Woven%20Window,%20I%20would%20like%20to%20book%20a%20consultation"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#25D366]/20 border border-[#25D366]/40 text-[#4ade80] text-xs tracking-wider hover:bg-[#25D366]/30 transition-colors"
              >
                <span>WhatsApp: +91 99148 93166</span>
              </a>
            </div>

            <div className="pt-2 flex items-center gap-4 sm:gap-6 text-xs text-[#d1c4b3]">
              <div>
                <strong className="block text-white font-serif text-base sm:text-lg">Zero Charge</strong>
                <span>Complimentary visit</span>
              </div>
              <div className="w-[1px] h-8 bg-[#2d251d]" />
              <div>
                <strong className="block text-white font-serif text-base sm:text-lg">Laser Calibrated</strong>
                <span>Exact drop & fullness</span>
              </div>
              <div className="w-[1px] h-8 bg-[#2d251d]" />
              <div>
                <strong className="block text-white font-serif text-base sm:text-lg">Turnkey Hang</strong>
                <span>Motorized or manual track</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#1a1511] border border-[#33291e] rounded-2xl p-5 sm:p-7">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#a89b8a] mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Mayank Gupta"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#14100d] border border-[#2d241b] text-white text-xs focus:outline-none focus:border-[#c5a880]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#a89b8a] mb-1">
                    Contact Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 99148 93166"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#14100d] border border-[#2d241b] text-white text-xs focus:outline-none focus:border-[#c5a880]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#a89b8a] mb-1">
                    City *
                  </label>
                  <select
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#14100d] border border-[#2d241b] text-white text-xs focus:outline-none focus:border-[#c5a880]"
                  >
                    <option value="Jalandhar">Jalandhar</option>
                    <option value="Ludhiana">Ludhiana</option>
                    <option value="Amritsar">Amritsar</option>
                    <option value="Chandigarh / Mohali">Chandigarh / Mohali</option>
                    <option value="Delhi NCR">Delhi NCR & Gurgaon</option>
                    <option value="Mumbai">Mumbai & Thane</option>
                    <option value="Other">Other City</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#a89b8a] mb-1">
                    Project Interest *
                  </label>
                  <select
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#14100d] border border-[#2d241b] text-white text-xs focus:outline-none focus:border-[#c5a880]"
                  >
                    <option value="Floor-to-Ceiling Drapery">Floor-to-Ceiling Curtains</option>
                    <option value="Luxury Upholstery">Custom Sofa Upholstery</option>
                    <option value="Villa / Penthouse Makeover">Full Villa Makeover</option>
                    <option value="Motorized Smart Curtains">Motorized Somfy Smart Tracks</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-[#c5a880] hover:bg-[#d6be9f] text-black font-semibold text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 shadow-xl shadow-[#c5a880]/15"
              >
                <span>Confirm Master Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );

  if (isOpenModal) {
    return (
      <div 
        className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto animate-fade-in"
        onClick={onCloseModal}
      >
        <div 
          className="relative w-full max-w-4xl my-auto max-h-[92vh] overflow-y-auto rounded-3xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button inside and floating */}
          <button
            onClick={onCloseModal}
            className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 hover:bg-black/90 text-white/80 hover:text-white border border-white/10 transition-all flex items-center gap-1.5 text-xs uppercase tracking-wider px-3"
            aria-label="Close Modal"
          >
            <X className="w-4 h-4" />
            <span className="hidden sm:inline">Close</span>
          </button>
          {content}
        </div>
      </div>
    );
  }

  return (
    <section className="py-20 bg-[#0c0c0c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {content}
      </div>
    </section>
  );
}
