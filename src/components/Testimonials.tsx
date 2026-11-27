'use client';

import React from 'react';
import { Sparkles, Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      quote: "Woven Window’s Belgian linen sheers completely transformed the sea-facing living room in our Worli duplex. The natural slub texture filters Mumbai's harsh glare into pure serenity.",
      author: "Natasha Kothari",
      role: "Principal Architect, Studio Terra",
      project: "Worli Penthouse Residence",
      rating: 5
    },
    {
      quote: "For high-traffic boutique hotel projects, Woven Shield+ is unbeatable. Spilled espresso and champagne wipes clean in seconds without losing that soft velvet tactile richness.",
      author: "Aditya Roy Chowdhury",
      role: "Hospitality Design Lead",
      project: "The Heritage Retreat, Goa",
      rating: 5
    },
    {
      quote: "Their swatch courier service and master draper laser measurements made custom curtain execution effortless. No sagging hems, flawless ripple folds, and unmatched craftsmanship.",
      author: "Pooja & Sameer Singhania",
      role: "Homeowners",
      project: "Golf Links Bungalow, Delhi",
      rating: 5
    }
  ];

  return (
    <section className="py-24 bg-[#0a0908] border-t border-[#1e1913] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-[#c5a880] text-xs uppercase tracking-[0.25em] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Endorsements</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#faf7f2] font-normal tracking-wide mb-4">
            Trusted by Discerning Architects & Living Spaces
          </h2>
          <p className="text-sm sm:text-base text-[#a89b8b] font-light leading-relaxed">
            Over 3,500 luxury residences, boutique hotels, and design studios draped in bespoke Woven Window fabrics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="p-8 rounded-2xl bg-[#14100c] border border-[#2b2218] hover:border-[#c5a880]/50 transition-all duration-300 flex flex-col justify-between shadow-xl"
            >
              <div>
                <div className="flex items-center gap-1 text-[#c5a880] mb-6">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#c5a880]" />
                  ))}
                </div>
                <Quote className="w-8 h-8 text-[#3d3224] mb-3" />
                <p className="text-sm text-[#ded3c5] font-light leading-relaxed mb-6 italic">
                  &ldquo;{rev.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-[#261e16]">
                <h4 className="font-serif text-lg text-[#faf6ee]">
                  {rev.author}
                </h4>
                <p className="text-xs text-[#c5a880] font-medium">
                  {rev.role}
                </p>
                <p className="text-[11px] text-[#7d7162] mt-0.5">
                  {rev.project}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

