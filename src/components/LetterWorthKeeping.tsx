"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface LetterWorthKeepingProps {
  onOpenConsultation?: () => void;
}

export default function LetterWorthKeeping({
  onOpenConsultation,
}: LetterWorthKeepingProps) {
  return (
    <section className="bg-[#0e0c0b] py-16 sm:py-24 px-4 sm:px-6 md:px-10 lg:px-16 overflow-hidden">
      <div className="max-w-[1360px] mx-auto">
        {/* Main curved cream container card */}
        <div className="bg-[#f5f0e6] rounded-[32px] sm:rounded-[44px] md:rounded-[52px] p-6 sm:p-10 md:p-12 lg:p-14 shadow-2xl">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 lg:gap-16">
            
            {/* Left Column: Macro Textured Fabric Image with fixed controlled width */}
            <div className="w-full md:w-[42%] lg:w-[38%] shrink-0">
              <div className="relative w-full aspect-[4/3] rounded-[22px] sm:rounded-[28px] overflow-hidden shadow-inner group bg-[#222]">
                <Image
                  src="/letter-fabric.jpg"
                  alt="Woven Window ripple weave textured luxury fabric"
                  fill
                  sizes="(max-width: 768px) 100vw, 480px"
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                  priority={false}
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-black/10 via-transparent to-white/10 pointer-events-none" />
              </div>
            </div>

            {/* Right Column: Editorial Luxury Typography */}
            <div className="w-full md:w-[58%] lg:w-[62%] flex flex-col justify-center items-center md:items-start text-center md:text-left">
              
              {/* Heading */}
              <h2 className="text-[34px] sm:text-[44px] md:text-[50px] lg:text-[58px] font-normal leading-[1.12] tracking-[-0.02em] text-[#1a1715]">
                A letter worth{" "}
                <span className="italic font-serif font-light text-[#9b7653] inline-block">
                  keeping.
                </span>
              </h2>

              {/* Subtitle description */}
              <p className="mt-4 sm:mt-5 text-[14px] sm:text-[15px] md:text-[16px] text-[#4d4843] max-w-[500px] leading-[1.65] font-light">
                New collections, studio notes and carefully curated inspiration — sent only when there is something worth sharing.
              </p>

              {/* Button */}
              <div className="mt-7 sm:mt-9 flex flex-wrap items-center justify-center md:justify-start gap-3 sm:gap-4 w-full">
                <button
                  onClick={onOpenConsultation}
                  className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#141211] hover:bg-[#2b2724] text-[#f5f0e6] text-[11px] sm:text-[12px] tracking-[0.16em] uppercase font-medium active:scale-[0.98] transition-all duration-300 shadow-md"
                >
                  <span>BOOK CONSULTATION</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
