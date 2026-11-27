'use client';

import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';

interface ShowcaseSlide {
  id: string;
  categoryTitle: string;
  topCards: [
    {
      image: string;
      tags: string[];
      title: string;
    },
    {
      image: string;
      tags: string[];
      title: string;
    },
    {
      image: string;
      tags: string[];
      title: string;
    }
  ];
  bottomLeft: {
    image: string;
    title: string;
    subtitle: string;
    verticalTag: string;
  };
  bottomRight: {
    title: string;
    subtitle: string;
    image: string;
  };
}

const SHOWCASE_SLIDES: ShowcaseSlide[] = [
  {
    id: 'slide-1',
    categoryTitle: 'Curtains & Architectural Sheers',
    topCards: [
      {
        image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
        tags: ['TEXTURE CURTAIN', 'ABACA'],
        title: 'Abaca Texture Curtain'
      },
      {
        image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
        tags: ['CURTAIN', 'COLVI'],
        title: 'Colvi Classical Drape'
      },
      {
        image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80',
        tags: ['WIDER WIDTH SHEER', 'SHEER LIBRARY 2'],
        title: 'Linen Sheer Cascade'
      }
    ],
    bottomLeft: {
      image: '/assests3.jpg',
      title: 'Alma',
      subtitle: 'Plain Sheer • Curtains',
      verticalTag: 'WW CURTAINS'
    },
    bottomRight: {
      title: 'CARLOS',
      subtitle: 'TEXTURE CURTAIN',
      image: '/assests4.jpg'
    }
  },
  {
    id: 'slide-2',
    categoryTitle: 'Heirloom Upholstery & Textures',
    topCards: [
      {
        image: 'https://images.unsplash.com/photo-1540518614846-7ede433c4ef7?auto=format&fit=crop&w=800&q=80',
        tags: ['BOUCLÉ WEAVE', 'PARIS 01'],
        title: 'Montmartre Bouclé'
      },
      {
        image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80',
        tags: ['VELVET', 'HERITAGE'],
        title: 'Cut Damask Velvet'
      },
      {
        image: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=800&q=80',
        tags: ['PERFORMANCE', 'SHIELD+'],
        title: 'Nano Chenille'
      }
    ],
    bottomLeft: {
      image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=80',
      title: 'Solstice',
      subtitle: 'Architectural Bouclé • Lounge',
      verticalTag: 'WW LIVING'
    },
    bottomRight: {
      title: 'AURELIA',
      subtitle: 'ROYAL CUT VELVET',
      image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1000&q=80'
    }
  }
];

interface CuratedShowcaseGridProps {
  onOpenConsultation?: () => void;
}

export default function CuratedShowcaseGrid({ onOpenConsultation }: CuratedShowcaseGridProps) {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const slide = SHOWCASE_SLIDES[currentSlideIndex];

  // Custom "VIEW" Cursor State
  const containerRef = useRef<HTMLDivElement>(null);
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [isHoveringGrid, setIsHoveringGrid] = useState(false);
  const [isHoveringButton, setIsHoveringButton] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setCursorPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handlePrev = () => {
    setCurrentSlideIndex((prev) => (prev === 0 ? SHOWCASE_SLIDES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlideIndex((prev) => (prev === SHOWCASE_SLIDES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="relative py-12 sm:py-16 bg-[#0c0b0a] text-white overflow-hidden select-none">
      <div 
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHoveringGrid(true)}
        onMouseLeave={() => setIsHoveringGrid(false)}
        className="max-w-[1440px] mx-auto px-4 sm:px-8 relative"
      >
        {/* Dynamic Smooth "VIEW" Cursor Follower */}
        <div
          className={`pointer-events-none absolute z-40 top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f5ede3] text-[#1a1714] shadow-2xl flex items-center justify-center font-medium tracking-widest uppercase transition-all duration-150 ease-out ${
            isHoveringGrid && !isHoveringButton
              ? 'opacity-100 scale-100 w-16 h-16 text-[10px]'
              : 'opacity-0 scale-50 w-8 h-8'
          }`}
          style={{
            transform: `translate3d(${cursorPos.x}px, ${cursorPos.y}px, 0) translate(-50%, -50%)`,
          }}
        >
          VIEW
        </div>

        {/* Carousel Side Navigation Buttons */}
        <button
          onClick={handlePrev}
          onMouseEnter={() => setIsHoveringButton(true)}
          onMouseLeave={() => setIsHoveringButton(false)}
          aria-label="Previous Collection"
          className="absolute -left-1 sm:left-2 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/90 hover:bg-white text-black flex items-center justify-center shadow-2xl transition-all duration-200 hover:scale-105 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-black" />
        </button>

        <button
          onClick={handleNext}
          onMouseEnter={() => setIsHoveringButton(true)}
          onMouseLeave={() => setIsHoveringButton(false)}
          aria-label="Next Collection"
          className="absolute -right-1 sm:right-2 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/90 hover:bg-white text-black flex items-center justify-center shadow-2xl transition-all duration-200 hover:scale-105 cursor-pointer"
        >
          <ArrowRight className="w-4 h-4 text-black" />
        </button>

        {/* Outer Dark Bento Wrapper with Reference Corner Aesthetics */}
        <div className="p-3 sm:p-5 rounded-[36px] bg-[#0c0c0c] border border-white/5 space-y-4">
          
          {/* Top Row: 3 Equal-Sized Curved Cards (With custom VIEW cursor) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Top Card 1 (Hanging Fabrics on rack) */}
            <div 
              onClick={onOpenConsultation}
              className="group relative h-64 sm:h-72 md:h-80 rounded-[28px] overflow-hidden bg-[#161412] border border-white/5 shadow-lg cursor-none"
            >
              <img
                src={slide.topCards[0].image}
                alt={slide.topCards[0].title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

              {/* Bottom Right Tags Container */}
              <div 
                className="absolute bottom-4 right-4 flex items-center space-x-1.5 z-10"
                onMouseEnter={() => setIsHoveringButton(true)}
                onMouseLeave={() => setIsHoveringButton(false)}
              >
                {slide.topCards[0].tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/10 text-[9px] sm:text-[10px] uppercase tracking-wider text-white/80 font-light cursor-default"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Top Card 2 (Elegantly Tied Curtain + Tags) */}
            <div 
              onClick={onOpenConsultation}
              className="group relative h-64 sm:h-72 md:h-80 rounded-[28px] overflow-hidden bg-[#161412] border border-white/5 shadow-lg cursor-none"
            >
              <img
                src={slide.topCards[1].image}
                alt={slide.topCards[1].title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

              {/* Bottom Right Tags Container */}
              <div 
                className="absolute bottom-4 right-4 flex items-center space-x-1.5 z-10"
                onMouseEnter={() => setIsHoveringButton(true)}
                onMouseLeave={() => setIsHoveringButton(false)}
              >
                {slide.topCards[1].tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/10 text-[9px] sm:text-[10px] uppercase tracking-wider text-white/80 font-light cursor-default"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Top Card 3 (Textured Sheer + Pampas grass + Tags) */}
            <div 
              onClick={onOpenConsultation}
              className="group relative h-64 sm:h-72 md:h-80 rounded-[28px] overflow-hidden bg-[#161412] border border-white/5 shadow-lg cursor-none"
            >
              <img
                src={slide.topCards[2].image}
                alt={slide.topCards[2].title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

              {/* Bottom Right Tags Container */}
              <div 
                className="absolute bottom-4 right-4 flex items-center space-x-1.5 z-10"
                onMouseEnter={() => setIsHoveringButton(true)}
                onMouseLeave={() => setIsHoveringButton(false)}
              >
                {slide.topCards[2].tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/10 text-[9px] sm:text-[10px] uppercase tracking-wider text-white/80 font-light cursor-default"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Row: 2 Asymmetric Bento Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            
            {/* Bottom Card 1: Wide Architectural Hero Card (Alma) */}
            <div 
              onClick={onOpenConsultation}
              className="lg:col-span-7 group relative h-80 sm:h-96 md:h-[420px] rounded-[32px] overflow-hidden bg-[#161412] border border-white/5 shadow-lg flex flex-col justify-end cursor-none"
            >
              <img
                src={slide.bottomLeft.image}
                alt={slide.bottomLeft.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent pointer-events-none" />

              {/* Bottom Left: Title & Subtitle like Reference Image */}
              <div className="relative z-10 p-6 sm:p-8">
                <h3 className="text-3xl sm:text-5xl font-light tracking-wide text-white font-sans">
                  {slide.bottomLeft.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/75 font-light tracking-wider mt-1">
                  {slide.bottomLeft.subtitle}
                </p>
              </div>

              {/* Right Edge: Vertical Badge / Tab */}
              <div className="absolute right-0 bottom-12 z-20 bg-black/80 backdrop-blur-md border-l border-y border-white/10 px-2 py-3 rounded-l-md">
                <span className="text-[9px] uppercase tracking-[0.25em] text-white/70 font-light [writing-mode:vertical-rl] rotate-180">
                  {slide.bottomLeft.verticalTag}
                </span>
              </div>
            </div>

            {/* Bottom Card 2: Carlos Texture Curtain Card */}
            <div className="lg:col-span-5 relative h-80 sm:h-96 md:h-[420px] rounded-[32px] bg-[#161311] border border-white/5 p-6 sm:p-7 flex flex-col justify-between shadow-lg">
              
              {/* Card Header inside: CARLOS / TEXTURE CURTAIN + Arrow Button */}
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="text-sm font-normal tracking-[0.25em] uppercase text-white/90">
                    {slide.bottomRight.title}
                  </h4>
                  <p className="text-[10px] tracking-[0.25em] uppercase text-white/50 mt-0.5">
                    {slide.bottomRight.subtitle}
                  </p>
                </div>

                <button
                  onClick={onOpenConsultation}
                  onMouseEnter={() => setIsHoveringButton(true)}
                  onMouseLeave={() => setIsHoveringButton(false)}
                  className="w-9 h-9 rounded-full border border-white/20 hover:border-white text-white/80 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  aria-label={`Explore ${slide.bottomRight.title}`}
                >
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

              {/* Inner Rounded Image showcasing texture fold */}
              <div 
                onClick={onOpenConsultation}
                className="relative w-full h-[76%] rounded-[24px] overflow-hidden bg-black mt-4 cursor-none group"
              >
                <img
                  src={slide.bottomRight.image}
                  alt={slide.bottomRight.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
