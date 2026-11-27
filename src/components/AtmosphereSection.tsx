'use client';

import React, { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface AtmosphereItem {
  id: string;
  name: string;
  category: 'curtains' | 'upholstery' | 'bedsheets';
  tag: string;
  thumbnail: string;
  featuredImage: string;
  numberIndex: string;
  subtitle: string;
}

const ITEMS: AtmosphereItem[] = [
  {
    id: 'amy',
    name: 'AMY',
    category: 'upholstery',
    tag: '• VELVET',
    subtitle: 'Sculptural Daybed & Lounge',
    thumbnail: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80',
    featuredImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1600&q=80',
    numberIndex: '05'
  },
  {
    id: 'bravia',
    name: 'BRAVIA',
    category: 'curtains',
    tag: '• SHEER LINEN',
    subtitle: 'Architectural Light Filtering',
    thumbnail: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80',
    featuredImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80',
    numberIndex: '04'
  },
  {
    id: 'bare-earth',
    name: 'BARE EARTH',
    category: 'bedsheets',
    tag: '• EGYPTIAN COTTON',
    subtitle: 'Heirloom Combed Weave',
    thumbnail: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=600&q=80',
    featuredImage: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=80',
    numberIndex: '06'
  }
];

interface AtmosphereSectionProps {
  onOpenConsultation?: () => void;
}

export default function AtmosphereSection({ onOpenConsultation }: AtmosphereSectionProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'curtains' | 'upholstery' | 'bedsheets'>('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const selectedItem = ITEMS[currentIndex];

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % ITEMS.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + ITEMS.length) % ITEMS.length);
  };

  const handleSelectCard = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  // Animation variants for smooth directional slide
  const slideVariants: any = {
    enter: (dir: number) => ({
      x: dir > 0 ? 60 : -60,
      opacity: 0,
      scale: 0.98,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: 'spring', stiffness: 260, damping: 28 },
        opacity: { duration: 0.35, ease: 'easeOut' },
        scale: { duration: 0.4, ease: 'easeOut' },
      },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -60 : 60,
      opacity: 0,
      scale: 0.98,
      transition: {
        x: { type: 'spring', stiffness: 260, damping: 28 },
        opacity: { duration: 0.25, ease: 'easeIn' },
      },
    }),
  };

  return (
    <section className="relative py-16 sm:py-24 bg-[#f8f6f0] text-[#141210] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        
        {/* Top Header Filter Bar (Matching Reference Image) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          
          {/* Left: Filter Tabs Pill */}
          <div className="inline-flex items-center p-1 rounded-full bg-[#ede8dc]/80 border border-[#dfd8ca]">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-5 py-2 rounded-full text-[11px] uppercase tracking-[0.2em] transition-all duration-200 ${
                activeTab === 'all'
                  ? 'bg-black text-white font-medium shadow-sm'
                  : 'text-[#443e37] hover:text-black'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setActiveTab('curtains')}
              className={`px-5 py-2 rounded-full text-[11px] uppercase tracking-[0.2em] transition-all duration-200 ${
                activeTab === 'curtains'
                  ? 'bg-black text-white font-medium shadow-sm'
                  : 'text-[#443e37] hover:text-black'
              }`}
            >
              Curtains
            </button>
            <button
              onClick={() => setActiveTab('upholstery')}
              className={`px-5 py-2 rounded-full text-[11px] uppercase tracking-[0.2em] transition-all duration-200 ${
                activeTab === 'upholstery'
                  ? 'bg-black text-white font-medium shadow-sm'
                  : 'text-[#443e37] hover:text-black'
              }`}
            >
              Upholstery
            </button>
            <button
              onClick={() => setActiveTab('bedsheets')}
              className={`px-5 py-2 rounded-full text-[11px] uppercase tracking-[0.2em] transition-all duration-200 ${
                activeTab === 'bedsheets'
                  ? 'bg-black text-white font-medium shadow-sm'
                  : 'text-[#443e37] hover:text-black'
              }`}
            >
              Bedsheets
            </button>
          </div>

          {/* Right: Explore Collection Button */}
          <button
            onClick={onOpenConsultation}
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-black hover:bg-[#2b2723] text-white text-[11px] uppercase tracking-[0.2em] font-medium transition-colors shadow-sm self-start sm:self-auto"
          >
            <span>Explore Collection</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Main Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column (Spans 6 cols): Thumbnails Carousel + Big Bold Headline */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            
            {/* Top Carousel Cards with Navigation Arrows */}
            <div className="relative">
              
              {/* Left Arrow Button with Hover Scale & Ripple */}
              <button
                onClick={handlePrev}
                aria-label="Previous Item"
                className="absolute -left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/95 hover:bg-white text-black shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4 text-black" />
              </button>

              {/* Right Arrow Button with Hover Scale & Ripple */}
              <button
                onClick={handleNext}
                aria-label="Next Item"
                className="absolute -right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/95 hover:bg-white text-black shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4 text-black" />
              </button>

              {/* 3 Rounded Cards Row with Animated Selection */}
              <div className="grid grid-cols-3 gap-3 sm:gap-4">
                {ITEMS.map((item, idx) => {
                  const isSelected = currentIndex === idx;
                  return (
                    <motion.div
                      key={item.id}
                      onClick={() => handleSelectCard(idx)}
                      animate={{
                        scale: isSelected ? 1.03 : 1,
                        opacity: isSelected ? 1 : 0.78,
                      }}
                      transition={{ duration: 0.3, ease: 'easeOut' }}
                      className={`group relative aspect-[4/5] sm:aspect-square rounded-[22px] sm:rounded-[26px] overflow-hidden bg-[#e8e2d4] cursor-pointer shadow-md transition-shadow duration-300 ${
                        isSelected
                          ? 'ring-2 ring-black shadow-xl'
                          : 'hover:opacity-100'
                      }`}
                    >
                      <img
                        src={item.thumbnail}
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent pointer-events-none" />

                      {/* Bottom Label (BRAVIA / AMY / BARE EARTH) */}
                      <div className="absolute bottom-3 left-3 right-3 text-left">
                        <span className={`text-[10px] sm:text-[11px] uppercase tracking-[0.2em] font-medium transition-colors ${
                          isSelected ? 'text-white' : 'text-white/80'
                        }`}>
                          {item.name}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Bottom: Big Signature Headline & Story Copy */}
            <div className="pt-10 sm:pt-14 pb-2">
              <h2 className="text-4xl sm:text-6xl font-light text-[#12100e] tracking-tight leading-[1.08] mb-6">
                Where fabric <br />
                becomes <br />
                <span className="font-normal">atmosphere.</span>
              </h2>

              <p className="text-xs sm:text-sm text-[#5a5249] font-light leading-relaxed max-w-lg">
                Our collections are drawn from Indian craft traditions and finished to bring warmth, 
                tactility, and architectural stillness to modern homes.
              </p>
            </div>
          </div>

          {/* Right Column: Massive Featured Showcase Piece WITH LUXURY SLIDE ANIMATION */}
          <div className="lg:col-span-6 relative rounded-[32px] sm:rounded-[38px] overflow-hidden bg-[#ebe4d6] min-h-[440px] sm:min-h-[540px] shadow-2xl flex items-center justify-center group">
            
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={selectedItem.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="absolute inset-0 w-full h-full"
              >
                <img
                  src={selectedItem.featuredImage}
                  alt={selectedItem.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
              </motion.div>
            </AnimatePresence>

            {/* Floating Pill Tag (• VELVET / • SHEER LINEN) with Crossfade Animation */}
            <div className="absolute top-8 right-8 z-20">
              <AnimatePresence mode="wait">
                <motion.span
                  key={selectedItem.tag}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.25 }}
                  className="inline-block px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md shadow-md text-[10px] uppercase tracking-[0.2em] text-[#1c1916] font-medium"
                >
                  {selectedItem.tag}
                </motion.span>
              </AnimatePresence>
            </div>

            {/* Left Edge: Vertical Slide Index Indicators (04, 05, 06) */}
            <div className="absolute left-6 top-1/2 -translate-y-1/2 z-20 flex flex-col space-y-3">
              {['04', '05', '06'].map((num, idx) => {
                const isActive = selectedItem.numberIndex === num;
                return (
                  <button
                    key={num}
                    onClick={() => handleSelectCard(idx)}
                    className={`w-9 h-9 rounded-full text-[10px] font-semibold flex items-center justify-center transition-all duration-300 ${
                      isActive
                        ? 'bg-white text-black shadow-lg scale-110'
                        : 'bg-black/35 backdrop-blur-sm text-white/80 hover:bg-black/50'
                    }`}
                  >
                    {num}
                  </button>
                );
              })}
            </div>

            {/* Bottom Overlay Label with Crossfade */}
            <div className="absolute bottom-6 right-8 text-right z-20">
              <AnimatePresence mode="wait">
                <motion.span
                  key={selectedItem.name}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="inline-block text-[11px] uppercase tracking-[0.25em] text-white/90 font-light drop-shadow"
                >
                  Collection &bull; {selectedItem.name}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
