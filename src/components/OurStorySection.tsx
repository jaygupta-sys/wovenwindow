'use client';

import React from 'react';

export default function OurStorySection() {
  return (
    <section className="relative py-20 sm:py-28 bg-[#f5f0e6] text-[#141210] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Story & Narrative (Matching Reference) */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Top Tag: — 04 — OUR STORY */}
            <div className="flex items-center space-x-3 text-[#7d7162]">
              <span className="w-8 h-[1px] bg-[#a89b8a] inline-block" />
              <p className="text-[11px] uppercase tracking-[0.3em] font-light text-[#635749]">
                04 &mdash; OUR STORY
              </p>
            </div>

            {/* Headline */}
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light text-[#12100e] tracking-tight leading-[1.08]">
              Fabrics that shape <br />
              <span className="italic font-serif font-light text-[#a88264]">
                everyday living.
              </span>
            </h2>

            {/* Story Paragraphs */}
            <div className="space-y-5 text-xs sm:text-sm text-[#5a5044] font-light leading-relaxed">
              <p>
                At Woven Window, founded by <strong className="text-[#1a1714] font-medium">Mayank Gupta</strong>, 
                our journey is a tapestry of timeless craftsmanship and bespoke living. We curate tailored drapery, 
                architectural curtains, and luxury upholstery that quietly become an organic part of a room.
              </p>

              <p>
                Rather than follow a passing season, we work in weave, weight, and finish &mdash; 
                choosing materials that age gracefully and interior spaces that stay recognisably themselves.
              </p>

              <p className="text-[#3b342c] font-normal">
                Because the finest fabric does not shout for attention. It simply belongs.
              </p>
            </div>

            {/* Founder Note */}
            <div className="pt-4 border-t border-[#dfd6c7] flex items-center justify-between">
              <div>
                <p className="font-serif text-lg tracking-wide text-[#1c1815]">
                  Mayank Gupta
                </p>
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#8c7f70] mt-0.5 font-light">
                  Founder & Principal Curator &bull; Woven Window
                </p>
              </div>

              <div className="text-[10px] uppercase tracking-widest text-[#a88264] px-3 py-1 rounded-full bg-[#ebe3d3] border border-[#d8cdb9]">
                Jalandhar Atelier
              </div>
            </div>

          </div>

          {/* Right Column: Close-Up Flowing Fluid Fabric Showcase (Exact Inspiration Texture) */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] sm:aspect-[16/11] rounded-[32px] sm:rounded-[38px] overflow-hidden bg-[#e6dfd1] shadow-xl border border-white/40">
              <img
                src="/story-fabric-texture.jpg"
                alt="Woven Window Artisan Fabric Texture"
                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
