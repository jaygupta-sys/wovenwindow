'use client';

import React from 'react';

export default function SlowerLivingGrid() {
  return (
    <section className="relative py-12 sm:py-16 bg-[#f5f0e6] text-[#141210] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12">
        
        {/* 4x2 Asymmetric Gallery & Narrative Grid (Matching Reference Image) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          
          {/* ROW 1 */}
          
          {/* Card 1: Text Card (Fabric shapes space...) */}
          <div className="aspect-[4/3] rounded-[28px] sm:rounded-[32px] bg-[#faf8f2] p-8 sm:p-10 flex flex-col justify-center border border-black/5 shadow-sm">
            <p className="text-base sm:text-lg lg:text-xl font-light text-[#221e1a] leading-relaxed tracking-wide">
              Fabric shapes space. <br />
              Crafted for slower <br />
              living.
            </p>
          </div>

          {/* Card 2: Authentic Woven Window Living Installation */}
          <div className="group relative aspect-[4/3] rounded-[28px] sm:rounded-[32px] overflow-hidden bg-[#e8e2d4] shadow-sm border border-black/5">
            <img
              src="/assests3.jpg"
              alt="Woven Window Bespoke Drapery Installation"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
              <span className="text-[11px] uppercase tracking-wider text-white font-medium">Bespoke Suite</span>
            </div>
          </div>

          {/* Card 3: Grey Tweed Wave Folds */}
          <div className="group relative aspect-[4/3] rounded-[28px] sm:rounded-[32px] overflow-hidden bg-[#e8e2d4] shadow-sm border border-black/5">
            <img
              src="/grid-tweed.jpg"
              alt="Sculpted Grey Tweed Ripple Fabric"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>

          {/* Card 4: Authentic Tailored Drapery Flow */}
          <div className="group relative aspect-[4/3] rounded-[28px] sm:rounded-[32px] overflow-hidden bg-[#e8e2d4] shadow-sm border border-black/5">
            <img
              src="/assests4.jpg"
              alt="Hand-Finished Luxury Drapes by Woven Window"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
              <span className="text-[11px] uppercase tracking-wider text-white font-medium">Atelier Finish</span>
            </div>
          </div>

          {/* ROW 2 */}

          {/* Card 5: Teal Modernist Curved Chair */}
          <div className="group relative aspect-[4/3] rounded-[28px] sm:rounded-[32px] overflow-hidden bg-[#e8e2d4] shadow-sm border border-black/5">
            <img
              src="/grid-chair.jpg"
              alt="Petrol Teal Sculptural Curved Lounge Chair"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>

          {/* Card 6: Authentic High-Couture Window Drapes */}
          <div className="group relative aspect-[4/3] rounded-[28px] sm:rounded-[32px] overflow-hidden bg-[#e8e2d4] shadow-sm border border-black/5">
            <img
              src="/assests9.jpg"
              alt="Woven Window Atelier Fabric Architecture"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
              <span className="text-[11px] uppercase tracking-wider text-white font-medium">Architectural Sheer</span>
            </div>
          </div>

          {/* Card 7: Text Card (Designed to belong...) */}
          <div className="aspect-[4/3] rounded-[28px] sm:rounded-[32px] bg-[#cfc8d4] p-8 sm:p-10 flex flex-col justify-center border border-black/5 shadow-sm">
            <p className="text-base sm:text-lg lg:text-xl font-light text-[#221e1a] leading-relaxed tracking-wide">
              Designed to belong. <br />
              Timeless forms, lasting <br />
              comfort.
            </p>
          </div>

          {/* Card 8: Seafoam Sage Bedding */}
          <div className="group relative aspect-[4/3] rounded-[28px] sm:rounded-[32px] overflow-hidden bg-[#e8e2d4] shadow-sm border border-black/5">
            <img
              src="/grid-bedding.jpg"
              alt="Heirloom Sage Seafoam Bed Linen"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>

        </div>

      </div>
    </section>
  );
}
