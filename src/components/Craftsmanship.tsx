'use client';

import React from 'react';
import { Sparkles, Feather, ShieldCheck, Compass, CheckCircle2 } from 'lucide-react';

export default function Craftsmanship() {
  const pillars = [
    {
      icon: Feather,
      title: 'Heritage Yarns & Raw Flax',
      description: 'Sourced from long-staple French and Belgian flax fields, combed Egyptian cottons, and sustainably harvested silk yarns.'
    },
    {
      icon: Compass,
      title: 'Architectural Pleat Engineering',
      description: 'Engineered with calibrated fullness (2.5x to 3x wave pleat, French pinch pleat) ensuring fluid, flawless floor-to-ceiling cascade.'
    },
    {
      icon: ShieldCheck,
      title: 'Woven Shield+ Nano Resistance',
      description: 'Molecular fluorocarbon-free treatment repellent to red wine, pet paws, coffee, and moisture without altering fabric breathability.'
    }
  ];

  return (
    <section id="craft" className="py-24 bg-[#0e0c0a] border-t border-[#1e1913] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Visual Showcase Collage */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden border border-[#2b2218] shadow-2xl bg-black">
              <img
                src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80"
                alt="Woven Window Atelier Craftsmanship"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            </div>

            {/* Floating Atelier Badge */}
            <div className="absolute -bottom-6 -right-4 sm:bottom-8 sm:-right-6 bg-[#16120e]/95 backdrop-blur-md border border-[#c5a880]/50 p-5 rounded-2xl shadow-2xl max-w-xs">
              <div className="flex items-center gap-2 mb-2 text-[#c5a880]">
                <Sparkles className="w-4 h-4" />
                <span className="text-[11px] uppercase tracking-widest font-semibold">Atelier Standard</span>
              </div>
              <p className="text-xs text-[#ded3c5] leading-relaxed">
                Every bespoke drapery order undergoes double hand-inspection, steam settling, and lead-weighted hems.
              </p>
            </div>
          </div>

          {/* Narrative Content */}
          <div>
            <div className="inline-flex items-center gap-2 text-[#c5a880] text-xs uppercase tracking-[0.25em] mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>The Atelier Philosophy</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl text-[#faf7f2] font-normal tracking-wide mb-6 leading-tight">
              Crafting The Intangible Grace of Living Spaces
            </h2>

            <p className="text-sm sm:text-base text-[#b0a190] font-light leading-relaxed mb-10">
              For over two decades, Woven Window has woven relationships between architecture and texture. 
              A curtain is not merely fabric hung before glass; it is a canvas that filters dawn, softens ambient 
              echos, and anchors the mood of an entire home.
            </p>

            {/* Pillars */}
            <div className="space-y-6">
              {pillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <div key={idx} className="flex items-start gap-4 p-4 rounded-xl bg-[#14100c] border border-[#261f17]">
                    <div className="p-2.5 rounded-lg bg-[#221a13] text-[#c5a880] shrink-0 mt-0.5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-serif text-lg text-[#faf6ee] mb-1">
                        {pillar.title}
                      </h4>
                      <p className="text-xs text-[#9d8f80] leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Accreditations */}
            <div className="mt-10 pt-6 border-t border-[#261e16] flex flex-wrap items-center gap-6 text-[11px] text-[#9c8e7e] uppercase tracking-widest">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#c5a880]" />
                OEKO-TEX Standard 100
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#c5a880]" />
                BS 5867 Flame Retardant
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#c5a880]" />
                ISO 9001 Certified Mills
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

