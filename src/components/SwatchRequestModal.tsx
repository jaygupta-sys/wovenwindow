'use client';

import React, { useState } from 'react';
import { X, Trash2, CheckCircle2, ArrowRight, PackageOpen, Sparkles } from 'lucide-react';
import { FabricItem } from '@/data/fabrics';

interface SwatchItem {
  id: string;
  fabric: FabricItem;
  color: string;
}

interface SwatchRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  swatches: SwatchItem[];
  onRemoveSwatch: (id: string) => void;
  onClearSwatches: () => void;
}

export default function SwatchRequestModal({
  isOpen,
  onClose,
  swatches,
  onRemoveSwatch,
  onClearSwatches,
}: SwatchRequestModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    city: '',
    address: '',
    pincode: '',
    role: 'Homeowner'
  });
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClearSwatches();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-2xl bg-[#120f0c] border border-[#2e251c] rounded-3xl p-6 sm:p-8 shadow-2xl max-h-[92vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-[#1c1813] text-[#b8a998] hover:text-white hover:bg-[#2c241c] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-12 px-4 space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#1b2b20] border border-[#2d5239] text-[#71cf8d] flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-3xl text-[#faf7f2]">
              Complimentary Swatch Box Dispatched
            </h3>
            <p className="text-sm text-[#baa996] max-w-md mx-auto leading-relaxed">
              Thank you, <strong className="text-white">{formData.name}</strong>. Your curated tactile fabric kit is being assembled by our atelier in Thane and will arrive within 48–72 hours via express courier.
            </p>
            <div className="p-4 rounded-xl bg-[#1b1612] border border-[#33291d] max-w-sm mx-auto text-xs text-[#a89a8a] text-left">
              <p>• Delivery City: <span className="text-white">{formData.city || 'Pan-India'}</span></p>
              <p>• Swatches Included: <span className="text-white">{swatches.length} Samples</span></p>
              <p>• Tracking link sent to: <span className="text-white">{formData.phone}</span></p>
            </div>
            <button
              onClick={handleReset}
              className="mt-6 px-6 py-3 rounded-full bg-[#c5a880] text-black font-semibold text-xs uppercase tracking-wider"
            >
              Continue Exploring
            </button>
          </div>
        ) : (
          <div>
            {/* Header */}
            <div className="mb-6">
              <div className="inline-flex items-center gap-2 text-[#c5a880] text-xs uppercase tracking-[0.25em] mb-2">
                <PackageOpen className="w-4 h-4" />
                <span>Complimentary Courier</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#faf7f2] font-normal tracking-wide">
                Your Bespoke Swatch Box ({swatches.length}/5)
              </h2>
              <p className="text-xs text-[#a89b8b] mt-1">
                Experience the weight, drape, and tactile nuance under your home&apos;s natural lighting.
              </p>
            </div>

            {/* Selected Swatches List */}
            {swatches.length === 0 ? (
              <div className="text-center py-10 border border-dashed border-[#2f271d] rounded-2xl mb-6">
                <PackageOpen className="w-10 h-10 text-[#695d50] mx-auto mb-3" />
                <p className="text-sm text-[#b8ab9a]">Your Swatch Box is currently empty.</p>
                <p className="text-xs text-[#7d7162] mt-1">
                  Click &ldquo;Order Free Swatch&rdquo; on any fabric in our library to add up to 5 complimentary samples.
                </p>
              </div>
            ) : (
              <div className="space-y-3 mb-6 max-h-48 overflow-y-auto pr-1">
                {swatches.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#181410] border border-[#2b2219]"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={item.fabric.image}
                        alt={item.fabric.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div>
                        <p className="font-serif text-sm text-[#faf7f2]">
                          {item.fabric.name}
                        </p>
                        <p className="text-[11px] text-[#9b8d7d]">
                          Selected Shade: <strong className="text-[#c5a880]">{item.color}</strong>
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => onRemoveSwatch(item.id)}
                      className="p-1.5 text-[#7a6f63] hover:text-[#d9534f] transition-colors"
                      title="Remove sample"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Form */}
            {swatches.length > 0 && (
              <form onSubmit={handleSubmit} className="space-y-4 pt-4 border-t border-[#261f17]">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-[#a89a88] mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Radhika Singhania"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#181410] border border-[#30271e] text-[#faf6ee] text-xs focus:outline-none focus:border-[#c5a880]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-[#a89a88] mb-1">
                      Mobile Number (For Courier OTP) *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98200 XXXXX"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#181410] border border-[#30271e] text-[#faf6ee] text-xs focus:outline-none focus:border-[#c5a880]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-[#a89a88] mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="radhika@example.com"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#181410] border border-[#30271e] text-[#faf6ee] text-xs focus:outline-none focus:border-[#c5a880]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-[#a89a88] mb-1">
                      City & Pincode *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      placeholder="Mumbai, 400050"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#181410] border border-[#30271e] text-[#faf6ee] text-xs focus:outline-none focus:border-[#c5a880]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#a89a88] mb-1">
                    Courier Delivery Address *
                  </label>
                  <textarea
                    required
                    rows={2}
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="Apartment / Villa, Street, Landmark"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#181410] border border-[#30271e] text-[#faf6ee] text-xs focus:outline-none focus:border-[#c5a880]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#c5a880] hover:bg-[#d6be9f] text-black font-semibold text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 shadow-xl shadow-[#c5a880]/15"
                >
                  <span>Dispatch Free Swatch Box</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

