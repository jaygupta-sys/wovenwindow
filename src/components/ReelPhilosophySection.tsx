'use client';

import React, { useState, useRef } from 'react';
import { Play, ArrowLeft, ArrowRight, Instagram } from 'lucide-react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';

interface ReelItem {
  id: string;
  reelId: string;
  title: string;
  location: string;
  image: string;
  video?: string;
  url: string;
}

const REELS: ReelItem[] = [
  {
    id: 'reel-stitching',
    reelId: 'DfqALE7BQa7',
    title: 'Expert Stitching & Finishing',
    location: 'Atelier Tailoring',
    image: '/reel-expert-stitching.jpg',
    video: '/video-stitching.mp4',
    url: 'https://www.instagram.com/reel/DfqALE7BQa7/',
  },
  {
    id: 'reel-window-2',
    reelId: 'DevzV2fBGwe',
    title: 'Tailored Champagne Drapes',
    location: 'Window Suite',
    image: '/reel-window-luxury.jpg',
    video: '/video-suite-luxury.mp4',
    url: 'https://www.instagram.com/reel/DevzV2fBGwe/',
  },
  {
    id: 'reel-jalandhar',
    reelId: 'DemQ6G4hgVP',
    title: 'Woven Windows Jalandhar',
    location: 'Jalandhar Residence',
    image: '/reel-jalandhar.jpg',
    video: '/video-double-layer.mp4',
    url: 'https://www.instagram.com/reel/DemQ6G4hgVP/',
  },
  {
    id: 'reel-sheer-ripple',
    reelId: 'DfK8Ph9TDs2',
    title: 'Architectural Ripple Sheer',
    location: 'Modern Living Villa',
    image: '/reel-jalandhar-sheers.jpg',
    video: '/video-sheer-ripple.mp4',
    url: 'https://www.instagram.com/reel/DfK8Ph9TDs2/',
  },
  {
    id: 'reel-panoramic',
    reelId: 'DemQ6G4hgVP',
    title: 'Panoramic Glass Curtain Wave',
    location: 'Master Bedroom Suite',
    image: '/assests3.jpg',
    video: '/video-panoramic.mp4',
    url: 'https://www.instagram.com/reel/DemQ6G4hgVP/',
  },
  {
    id: 'reel-pleats',
    reelId: 'DevzV2fBGwe',
    title: 'Hand-Pleated Drapery Motion',
    location: 'Atelier Craftsmanship',
    image: '/assests4.jpg',
    video: '/video-pleats.mp4',
    url: 'https://www.instagram.com/reel/DevzV2fBGwe/',
  },
];

export default function ReelPhilosophySection() {
  const [focusedIndex, setFocusedIndex] = useState(0);

  // Custom "WATCH" Follower Cursor State
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [isHoveringReels, setIsHoveringReels] = useState(false);

  // Pinning Container Ref for horizontal scroll
  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll Progress across the 320vh height of the pinned section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Calculate the total horizontal travel distance:
  // 6 cards * (310px width + 28px gap) = 2028px travel span
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    ['0px', '-1700px']
  );

  // Dynamic Focus calculation: update active focused index based on scroll
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const rawIndex = Math.round(latest * (REELS.length - 1));
    const clampedIndex = Math.min(Math.max(rawIndex, 0), REELS.length - 1);
    setFocusedIndex(clampedIndex);
  });

  // Mouse move handler for custom "WATCH" cursor
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCursorPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleNext = () => {
    if (focusedIndex < REELS.length - 1) {
      const step = 1 / (REELS.length - 1);
      const targetProgress = (focusedIndex + 1) * step;
      if (containerRef.current) {
        const totalScrollable = containerRef.current.offsetHeight - window.innerHeight;
        window.scrollTo({
          top: containerRef.current.offsetTop + totalScrollable * targetProgress,
          behavior: 'smooth'
        });
      }
    }
  };

  const handlePrev = () => {
    if (focusedIndex > 0) {
      const step = 1 / (REELS.length - 1);
      const targetProgress = (focusedIndex - 1) * step;
      if (containerRef.current) {
        const totalScrollable = containerRef.current.offsetHeight - window.innerHeight;
        window.scrollTo({
          top: containerRef.current.offsetTop + totalScrollable * targetProgress,
          behavior: 'smooth'
        });
      }
    }
  };

  return (
    <section
      ref={containerRef}
      className="relative h-[320vh] bg-[#0c0a09] text-white select-none"
    >
      {/* Sticky Fullscreen Viewport Window */}
      <div 
        className="sticky top-0 h-screen w-full flex flex-col justify-between overflow-hidden py-8 sm:py-10"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHoveringReels(true)}
        onMouseLeave={() => setIsHoveringReels(false)}
      >
        {/* Custom "WATCH" Follower Cursor Pill */}
        <div
          className={`pointer-events-none absolute z-50 transition-opacity duration-300 ease-out hidden md:flex items-center justify-center ${
            isHoveringReels ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
          }`}
          style={{
            transform: `translate3d(${cursorPos.x - 36}px, ${cursorPos.y - 36}px, 0)`,
          }}
        >
          <div className="w-[72px] h-[72px] rounded-full bg-[#f5efe6] text-black shadow-2xl flex items-center justify-center border border-black/10">
            <span className="text-[10px] font-medium tracking-[0.2em] uppercase pl-0.5">
              WATCH
            </span>
          </div>
        </div>

        {/* Top Header: Exact Reference Layout */}
        <div className="text-center pt-2 sm:pt-4 px-4 z-20">
          <div className="flex items-center justify-center space-x-2 text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-[#c5a880] font-medium">
            <span>THE EDIT</span>
            <span className="text-white/40">•</span>
            <span>OUR PHILOSOPHY</span>
          </div>
          <p className="mt-2.5 max-w-[620px] mx-auto text-xs sm:text-[13px] text-white/70 font-light leading-relaxed">
            Every piece is finished to balance atmosphere, material and form — bringing quiet order to the rhythm of everyday living.
          </p>
        </div>

        {/* Center: Horizontally Translating Reel Carousel */}
        <div className="relative w-full flex items-center my-auto overflow-visible py-4">
          <motion.div
            style={{ 
              x,
              marginLeft: 'calc(50vw - 155px)',
            }}
            className="flex items-center space-x-6 sm:space-x-7"
          >
            {REELS.map((reel, index) => {
              const isFocused = index === focusedIndex;

              return (
                <a
                  key={reel.id}
                  href={reel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group relative shrink-0 w-[270px] sm:w-[310px] aspect-[9/16] rounded-2xl shadow-2xl transition-all duration-500 bg-[#141210] block cursor-none ${
                    isFocused
                      ? 'scale-100 z-30 opacity-100'
                      : 'scale-[0.94] z-10 opacity-70 hover:opacity-90'
                  }`}
                >
                  {/* Corner Viewfinder Framing Brackets */}
                  {isFocused && (
                    <div className="absolute -inset-3 pointer-events-none z-40 transition-all duration-300">
                      <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-white" />
                      <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-white" />
                      <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-white" />
                      <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-white" />
                    </div>
                  )}

                  {/* Card Container with Rounded Corners */}
                  <div className="w-full h-full rounded-2xl overflow-hidden relative">
                    {/* Real Video Autoplay Loop if available, falling back to crisp image */}
                    {reel.video ? (
                      <video
                        src={reel.video}
                        poster={reel.image}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className={`w-full h-full object-cover transition-all duration-700 ${
                          isFocused
                            ? 'brightness-100 contrast-100 saturate-100 group-hover:scale-105'
                            : 'brightness-[0.75] contrast-[0.95] saturate-[0.6]'
                        }`}
                      />
                    ) : (
                      <img
                        src={reel.image}
                        alt={reel.title}
                        className={`w-full h-full object-cover transition-all duration-700 ${
                          isFocused
                            ? 'brightness-100 contrast-100 saturate-100 group-hover:scale-105'
                            : 'brightness-[0.75] contrast-[0.95] saturate-[0.6]'
                        }`}
                      />
                    )}

                    {/* Subtle vignette */}
                    <div className={`absolute inset-0 transition-opacity duration-500 pointer-events-none ${
                      isFocused 
                        ? 'bg-gradient-to-t from-black/80 via-black/15 to-black/25' 
                        : 'bg-black/25'
                    }`} />

                    {/* Circular Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className={`rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300 ${
                        isFocused
                          ? 'w-14 h-14 bg-black/60 border border-white/80 text-white shadow-xl scale-100 group-hover:scale-110 group-hover:bg-[#c5a880] group-hover:text-black group-hover:border-transparent'
                          : 'w-11 h-11 bg-black/40 border border-white/30 text-white/80 scale-90'
                      }`}>
                        <Play className={`${isFocused ? 'w-6 h-6 ml-1' : 'w-4 h-4 ml-0.5'} fill-current`} />
                      </div>
                    </div>

                    {/* Bottom Details & Tag */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white drop-shadow-md pointer-events-none">
                      <div className="flex items-center space-x-1.5 overflow-hidden pr-2">
                        <Instagram className={`w-3.5 h-3.5 shrink-0 ${isFocused ? 'text-[#c5a880]' : 'text-white/60'}`} />
                        <span className={`text-[10px] uppercase tracking-wider font-light truncate ${
                          isFocused ? 'text-white' : 'text-white/80'
                        }`}>
                          {reel.title}
                        </span>
                      </div>
                      {isFocused && (
                        <span className="text-[9px] uppercase tracking-widest text-black font-semibold bg-[#c5a880] px-2 py-0.5 rounded-full shrink-0">
                          Reel
                        </span>
                      )}
                    </div>
                  </div>
                </a>
              );
            })}
          </motion.div>
        </div>

        {/* Bottom Bar: Exact Reference Image Layout (Divider + 05/05 Ticks + VIEW ON INSTAGRAM + Arrows) */}
        <div className="w-full border-t border-white/10 pt-5 z-20">
          <div className="max-w-[1500px] mx-auto px-6 sm:px-12 flex items-center justify-between">
            
            {/* Left Side: Index (05 / 06) + Segmented Progress Ticks */}
            <div className="flex items-center space-x-4">
              <span className="text-xs uppercase tracking-[0.25em] text-white/70 font-light font-mono">
                {String(focusedIndex + 1).padStart(2, '0')} / {String(REELS.length).padStart(2, '0')}
              </span>

              {/* Segmented Ticks */}
              <div className="flex items-center space-x-1.5">
                {REELS.map((_, i) => (
                  <span
                    key={i}
                    className={`block h-1 transition-all duration-500 rounded-full ${
                      i === focusedIndex
                        ? 'w-6 bg-[#ede7db]'
                        : 'w-2 bg-white/20'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Right Side: WATCH ON INSTAGRAM Button + Prev/Next Arrow Buttons */}
            <div className="flex items-center space-x-3">
              <a
                href="https://www.instagram.com/wovenwindows.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full border border-white/20 text-white/90 hover:text-white hover:border-white text-[11px] uppercase tracking-[0.2em] font-medium transition-colors backdrop-blur-sm"
              >
                <span>WATCH ON INSTAGRAM</span>
                <span className="text-xs">↗</span>
              </a>

              {/* Arrow Prev Button */}
              <button
                onClick={handlePrev}
                disabled={focusedIndex === 0}
                aria-label="Previous reel"
                className={`w-9 h-9 rounded-full border border-white/20 flex items-center justify-center transition-colors ${
                  focusedIndex === 0
                    ? 'opacity-30 cursor-not-allowed'
                    : 'hover:bg-white hover:text-black cursor-pointer text-white/80'
                }`}
              >
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>

              {/* Arrow Next Button */}
              <button
                onClick={handleNext}
                disabled={focusedIndex === REELS.length - 1}
                aria-label="Next reel"
                className={`w-9 h-9 rounded-full border border-white/20 flex items-center justify-center transition-colors ${
                  focusedIndex === REELS.length - 1
                    ? 'opacity-30 cursor-not-allowed'
                    : 'hover:bg-white hover:text-black cursor-pointer text-white/80'
                }`}
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
