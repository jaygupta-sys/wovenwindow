'use client';

import React, { useRef, useState } from 'react';
import { Volume2, VolumeX, ArrowRight } from 'lucide-react';

interface HeroProps {
  onSelectCategory: (category: string) => void;
}

export default function Hero({ onSelectCategory }: HeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  const toggleSound = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <section className="relative w-full h-screen min-h-[640px] overflow-hidden bg-[#121110] flex flex-col justify-between">
      {/* Background Fullscreen Video */}
      <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          poster="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1920&q=80"
          className="w-full h-full object-cover"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>

        {/* Minimal Natural Gradient Overlay - soft on left for text legibility, clear elsewhere */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/25 to-black/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
      </div>

      {/* Spacer for Top Navbar */}
      <div className="h-24 sm:h-28" />

      {/* Middle Hero Content Area */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 sm:px-12 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          {/* Left Column: Eyebrow + Huge Heading + Subtitle */}
          <div className="lg:col-span-8 space-y-6">
            {/* Tagline / Eyebrow */}
            <div className="flex items-center space-x-3 text-white/70">
              <span className="w-8 h-[1px] bg-white/40 inline-block" />
              <p className="text-[11px] uppercase tracking-[0.3em] font-light text-white/80">
                Woven Window — The Art of Fabrics
              </p>
            </div>

            {/* Main Headline */}
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-light text-white tracking-tight leading-[1.05]">
              Where light <br />
              flows with <br />
              <span className="italic font-serif font-light text-[#ecd5bd]">
                poetry.
              </span>
            </h1>

            {/* Description Paragraph */}
            <p className="text-xs sm:text-sm text-white/75 font-light leading-relaxed max-w-md pt-2">
              Crafting architectural curtains and artisanal fabrics that filter daylight into warmth, 
              framing every window with effortless serenity.
            </p>
          </div>

          {/* Right Column: Sleek Transparent Pill CTA Button */}
          <div className="lg:col-span-4 flex lg:justify-end pb-2">
            <a
              href="#fabrics"
              className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full border border-white/50 hover:border-white text-white text-xs uppercase tracking-[0.22em] font-light bg-black/20 hover:bg-white/10 backdrop-blur-sm transition-all duration-300 group"
            >
              <span>Explore Collections</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar: Horizontal Categories, Sound Toggle, Scroll, WhatsApp */}
      <div className="relative z-20 w-full border-t border-white/20 bg-gradient-to-t from-black/50 to-transparent">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 py-5 flex items-center justify-between">
          {/* Left: Sound Toggle + Category Navigation */}
          <div className="flex items-center space-x-6 sm:space-x-10">
            {/* Audio Toggle */}
            <button
              onClick={toggleSound}
              className="w-8 h-8 rounded-full border border-white/30 hover:border-white text-white/80 hover:text-white flex items-center justify-center transition-colors"
              title={isMuted ? 'Unmute video' : 'Mute video'}
              aria-label="Toggle sound"
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-[#ecd5bd]" />}
            </button>

            {/* Categories */}
            <div className="flex items-center space-x-6 sm:space-x-8 text-[11px] uppercase tracking-[0.25em] text-white/75 font-light">
              <button
                onClick={() => onSelectCategory('upholstery')}
                className="hover:text-white transition-colors"
              >
                Upholstery
              </button>
              <button
                onClick={() => onSelectCategory('curtains')}
                className="hover:text-white transition-colors"
              >
                Curtains
              </button>
              <button
                onClick={() => onSelectCategory('bedding')}
                className="hover:text-white transition-colors"
              >
                Bed Sheets
              </button>
              <button
                onClick={() => onSelectCategory('all')}
                className="hover:text-white transition-colors hidden sm:inline"
              >
                Premium Fabrics
              </button>
            </div>
          </div>

          {/* Right: Scroll Indicator */}
          <div className="hidden sm:flex items-center space-x-2 text-[10px] uppercase tracking-[0.3em] text-white/60 font-light">
            <span>Scroll</span>
            <span className="w-4 h-[1px] bg-white/40 inline-block" />
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Action Button */}
      <a
        href="https://wa.me/919914893166?text=Hi%20Woven%20Window,%20I%20would%20like%20to%20book%20a%20consultation%20and%20explore%20fabrics"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white shadow-2xl transition-all duration-300 hover:scale-105 group border border-white/20"
        title="Chat on WhatsApp (+91 99148 93166)"
        aria-label="WhatsApp"
      >
        <div className="relative flex items-center justify-center">
          <svg
            className="w-7 h-7 fill-white"
            viewBox="0 0 24 24"
          >
            <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.312.045-.694.06-2.18-.553-1.614-.666-2.613-2.316-2.694-2.424-.08-.108-.655-.873-.655-1.666 0-.793.414-1.183.56-1.341.146-.157.32-.198.428-.198.106 0 .213.002.305.007.098.005.228-.037.356.27.13.313.447 1.09.486 1.17.04.08.067.174.013.281-.053.107-.08.174-.16.267-.08.093-.17.208-.242.279-.08.08-.163.167-.07.327.093.16.413.682.887 1.103.61.542 1.124.71 1.284.79.16.08.254.067.348-.04.094-.108.4-.467.507-.627.107-.16.214-.134.36-.08.147.053.934.441 1.094.521.16.08.267.12.307.187.04.067.04.387-.104.792z"/>
          </svg>
          <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
          </span>
        </div>
        <div className="hidden sm:flex flex-col text-left">
          <span className="text-[10px] uppercase tracking-wider font-semibold opacity-90 leading-none">Chat With Us</span>
          <span className="text-xs font-bold leading-tight mt-0.5">+91 99148 93166</span>
        </div>
      </a>
    </section>
  );
}
