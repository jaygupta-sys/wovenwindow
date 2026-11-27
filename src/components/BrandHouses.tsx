'use client';

import React from 'react';
import { BRAND_COLLECTIONS, BrandCollection } from '@/data/fabrics';
import { ArrowUpRight, Sparkles } from 'lucide-react';

interface BrandHousesProps {
  onSelectBrand: (brandName: string) => void;
}

export default function BrandHouses({ onSelectBrand }: BrandHousesProps) {
  return (
    <section id="brands" className="py-24 bg-[#0e0c0a] border-t border-[#1f1a14] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-[#c5a880] text-xs uppercase tracking-[0.25em] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Four Design Houses</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#faf7f2] font-normal tracking-wide mb-4">
            Curated Expressions of Living
          </h2>
          <p className="text-sm sm:text-base text-[#a89b8b] font-light leading-relaxed">
            From raw, earth-hewn Belgian flax to ultra-resilient performance fibers and royal velvet weaves — 
            each atelier house represents a unique design philosophy.
          </p>
        </div>

        {/* 4 Brand Houses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {BRAND_COLLECTIONS.map((house: BrandCollection) => (
            <div
              key={house.id}
              className="group relative rounded-2xl overflow-hidden bg-[#161310] border border-[#2b2319] hover:border-[#c5a880]/60 transition-all duration-500 shadow-xl"
            >
              {/* Background Image Container with Zoom */}
              <div className="relative h-80 sm:h-96 w-full overflow-hidden">
                <img
                  src={house.heroImage}
                  alt={house.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#161310] via-[#161310]/60 to-black/30" />
                
                {/* Top Badge */}
                <div className="absolute top-5 left-5">
                  <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[11px] uppercase tracking-widest text-[#c5a880]">
                    {house.swatchCount}
                  </span>
                </div>
              </div>

              {/* Content Overlay */}
              <div className="p-6 sm:p-8 -mt-24 relative z-10">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#faf7f2] group-hover:text-[#c5a880] transition-colors">
                    {house.name}
                  </h3>
                  <button 
                    onClick={() => onSelectBrand(house.name)}
                    className="w-10 h-10 rounded-full bg-[#241e17] group-hover:bg-[#c5a880] text-[#c5a880] group-hover:text-black flex items-center justify-center transition-all duration-300"
                    title={`Explore ${house.name}`}
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </button>
                </div>

                <p className="text-xs uppercase tracking-[0.2em] text-[#c5a880] font-medium mb-3">
                  {house.tagline}
                </p>

                <p className="text-xs sm:text-sm text-[#b8ab9a] font-light leading-relaxed mb-6">
                  {house.description}
                </p>

                {/* Key feature pills */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-[#2d2419]">
                  {house.features.map((feature, i) => (
                    <span 
                      key={i}
                      className="text-[11px] px-2.5 py-1 rounded bg-[#201a14] border border-[#33291e] text-[#ccc1b2]"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

