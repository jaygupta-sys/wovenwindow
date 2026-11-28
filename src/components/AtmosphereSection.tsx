'use client';

import React, { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export interface AtmosphereItem {
  id: string;
  name: string;
  category: 'curtains' | 'upholstery' | 'bedsheets';
  tag: string;
  thumbnail: string;
  featuredImage: string;
  numberIndex: string;
  subtitle: string;
}

// 5 Curated Items per Category
const CURTAINS_ITEMS: AtmosphereItem[] = [
  {
    id: 'curtain-1',
    name: 'BRAVIA',
    category: 'curtains',
    tag: '• SHEER LINEN',
    subtitle: 'Architectural Light Filtering',
    thumbnail: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80',
    featuredImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80',
    numberIndex: '01'
  },
  {
    id: 'curtain-2',
    name: 'SILK WAVE',
    category: 'curtains',
    tag: '• RAW SILK',
    subtitle: 'Floor-to-Ceiling Ripple Drop',
    thumbnail: '/reel-window-luxury.jpg',
    featuredImage: '/reel-window-luxury.jpg',
    numberIndex: '02'
  },
  {
    id: 'curtain-3',
    name: 'AURA SHEER',
    category: 'curtains',
    tag: '• BELGIAN SHEER',
    subtitle: 'Gentle Sunlight Diffusion',
    thumbnail: '/reel-jalandhar-sheers.jpg',
    featuredImage: '/reel-jalandhar-sheers.jpg',
    numberIndex: '03'
  },
  {
    id: 'curtain-4',
    name: 'NORDIC DRAPE',
    category: 'curtains',
    tag: '• THERMAL BLACKOUT',
    subtitle: 'Deep Acoustic & Privacy Pleats',
    thumbnail: '/story-fabric-texture.jpg',
    featuredImage: '/story-fabric-texture.jpg',
    numberIndex: '04'
  },
  {
    id: 'curtain-5',
    name: 'ATELIER RIPPLE',
    category: 'curtains',
    tag: '• DOUBLE PINCH PLEAT',
    subtitle: 'Hand-Pleated Architectural Fall',
    thumbnail: '/reel-jalandhar-enhanced.jpg',
    featuredImage: '/reel-jalandhar-enhanced.jpg',
    numberIndex: '05'
  }
];

const UPHOLSTERY_ITEMS: AtmosphereItem[] = [
  {
    id: 'upholstery-1',
    name: 'AMY SOFA',
    category: 'upholstery',
    tag: '• VELVET LOUNGE',
    subtitle: 'Sculptural Daybed & Lounge Fabric',
    thumbnail: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80',
    featuredImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1600&q=80',
    numberIndex: '01'
  },
  {
    id: 'upholstery-2',
    name: 'HERITAGE TWEED',
    category: 'upholstery',
    tag: '• HEAVY BOUCLÉ',
    subtitle: 'Tactile Accent Chair Texture',
    thumbnail: '/grid-chair.jpg',
    featuredImage: '/grid-chair.jpg',
    numberIndex: '02'
  },
  {
    id: 'upholstery-3',
    name: 'SIENA OTTOMAN',
    category: 'upholstery',
    tag: '• SUEDE FINISH',
    subtitle: 'High-Durability Textured Weave',
    thumbnail: '/grid-ottoman.jpg',
    featuredImage: '/grid-ottoman.jpg',
    numberIndex: '03'
  },
  {
    id: 'upholstery-4',
    name: 'TERRA CUSHIONS',
    category: 'upholstery',
    tag: '• WOVEN JACQUARD',
    subtitle: 'Artisanal Cushion Couture',
    thumbnail: '/grid-cushions.jpg',
    featuredImage: '/grid-cushions.jpg',
    numberIndex: '04'
  },
  {
    id: 'upholstery-5',
    name: 'ROYAL VELVET',
    category: 'upholstery',
    tag: '• 100K MARTINDALE',
    subtitle: 'Heavy Commercial Grade Softness',
    thumbnail: '/grid-tweed.jpg',
    featuredImage: '/grid-tweed.jpg',
    numberIndex: '05'
  }
];

const BEDSHEETS_ITEMS: AtmosphereItem[] = [
  {
    id: 'bedsheet-1',
    name: 'BARE EARTH',
    category: 'bedsheets',
    tag: '• EGYPTIAN COTTON',
    subtitle: 'Heirloom Combed Weave 800TC',
    thumbnail: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=600&q=80',
    featuredImage: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=80',
    numberIndex: '01'
  },
  {
    id: 'bedsheet-2',
    name: 'LINEN BEDDING',
    category: 'bedsheets',
    tag: '• WASHED LINEN',
    subtitle: 'Breathable Natural Slub',
    thumbnail: '/grid-bedding.jpg',
    featuredImage: '/grid-bedding.jpg',
    numberIndex: '02'
  },
  {
    id: 'bedsheet-3',
    name: 'IVORY SATEEN',
    category: 'bedsheets',
    tag: '• SILK SATEEN',
    subtitle: 'Ultra Lustrous Smooth Touch',
    thumbnail: '/first.jpeg',
    featuredImage: '/first.jpeg',
    numberIndex: '03'
  },
  {
    id: 'bedsheet-4',
    name: 'ORGANIC PERCALE',
    category: 'bedsheets',
    tag: '• CRISP PERCALE',
    subtitle: 'Matte Finish Hotel-Grade Weave',
    thumbnail: '/third.jpeg',
    featuredImage: '/third.jpeg',
    numberIndex: '04'
  },
  {
    id: 'bedsheet-5',
    name: 'HEIRLOOM DUVET',
    category: 'bedsheets',
    tag: '• FLUFFED DOWN & WEAVE',
    subtitle: 'Restorative Pure Comfort',
    thumbnail: '/fourth.jpeg',
    featuredImage: '/fourth.jpeg',
    numberIndex: '05'
  }
];

// In 'ALL' mode: exactly 5 distinct images showing Curtains, Upholstery & Sofa, Bedsheets & Textures
const ALL_ITEMS: AtmosphereItem[] = [
  {
    id: 'all-curtains-1',
    name: 'BRAVIA CURTAINS',
    category: 'curtains',
    tag: '• SHEER LINEN',
    subtitle: 'Architectural Light Filtering',
    thumbnail: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80',
    featuredImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80',
    numberIndex: '01'
  },
  {
    id: 'all-upholstery-1',
    name: 'AMY SOFA',
    category: 'upholstery',
    tag: '• VELVET LOUNGE',
    subtitle: 'Sculptural Daybed & Lounge',
    thumbnail: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80',
    featuredImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1600&q=80',
    numberIndex: '02'
  },
  {
    id: 'all-bedding-1',
    name: 'BARE EARTH BEDSHEETS',
    category: 'bedsheets',
    tag: '• EGYPTIAN COTTON',
    subtitle: 'Heirloom Combed Weave 800TC',
    thumbnail: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=600&q=80',
    featuredImage: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=80',
    numberIndex: '03'
  },
  {
    id: 'all-chair-1',
    name: 'BOUCLÉ ARMCHAIR',
    category: 'upholstery',
    tag: '• BESPOKE SEATING',
    subtitle: 'Rich High-Density Comfort',
    thumbnail: '/grid-chair.jpg',
    featuredImage: '/grid-chair.jpg',
    numberIndex: '04'
  },
  {
    id: 'all-curtain-2',
    name: 'ATELIER PLEATS',
    category: 'curtains',
    tag: '• LUXE DRAPERY',
    subtitle: 'Master Tailored Ripple Hang',
    thumbnail: '/reel-window-luxury.jpg',
    featuredImage: '/reel-window-luxury.jpg',
    numberIndex: '05'
  }
];

interface AtmosphereSectionProps {
  onOpenConsultation?: () => void;
}

export default function AtmosphereSection({ onOpenConsultation }: AtmosphereSectionProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'curtains' | 'upholstery' | 'bedsheets'>('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  // Dynamic items list based on selected category tab
  const currentItems = 
    activeTab === 'curtains'
      ? CURTAINS_ITEMS
      : activeTab === 'upholstery'
      ? UPHOLSTERY_ITEMS
      : activeTab === 'bedsheets'
      ? BEDSHEETS_ITEMS
      : ALL_ITEMS;

  const safeIndex = currentIndex >= currentItems.length ? 0 : currentIndex;
  const selectedItem = currentItems[safeIndex];

  const handleTabChange = (tab: 'all' | 'curtains' | 'upholstery' | 'bedsheets') => {
    setActiveTab(tab);
    setCurrentIndex(0);
    setDirection(1);
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % currentItems.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + currentItems.length) % currentItems.length);
  };

  const handleSelectCard = (index: number) => {
    setDirection(index > safeIndex ? 1 : -1);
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
          <div className="inline-flex items-center p-1 rounded-full bg-[#ede8dc]/80 border border-[#dfd8ca] overflow-x-auto">
            <button
              onClick={() => handleTabChange('all')}
              className={`px-5 py-2 rounded-full text-[11px] uppercase tracking-[0.2em] transition-all duration-200 cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-black text-white font-medium shadow-sm'
                  : 'text-[#443e37] hover:text-black'
              }`}
            >
              All
            </button>
            <button
              onClick={() => handleTabChange('curtains')}
              className={`px-5 py-2 rounded-full text-[11px] uppercase tracking-[0.2em] transition-all duration-200 cursor-pointer ${
                activeTab === 'curtains'
                  ? 'bg-black text-white font-medium shadow-sm'
                  : 'text-[#443e37] hover:text-black'
              }`}
            >
              Curtains
            </button>
            <button
              onClick={() => handleTabChange('upholstery')}
              className={`px-5 py-2 rounded-full text-[11px] uppercase tracking-[0.2em] transition-all duration-200 cursor-pointer ${
                activeTab === 'upholstery'
                  ? 'bg-black text-white font-medium shadow-sm'
                  : 'text-[#443e37] hover:text-black'
              }`}
            >
              Upholstery
            </button>
            <button
              onClick={() => handleTabChange('bedsheets')}
              className={`px-5 py-2 rounded-full text-[11px] uppercase tracking-[0.2em] transition-all duration-200 cursor-pointer ${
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
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-black hover:bg-[#2b2723] text-white text-[11px] uppercase tracking-[0.2em] font-medium transition-colors shadow-sm self-start sm:self-auto cursor-pointer"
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
              
              {/* Left Arrow Button */}
              <button
                onClick={handlePrev}
                aria-label="Previous Item"
                className="absolute -left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/95 hover:bg-white text-black shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4 text-black" />
              </button>

              {/* Right Arrow Button */}
              <button
                onClick={handleNext}
                aria-label="Next Item"
                className="absolute -right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/95 hover:bg-white text-black shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4 text-black" />
              </button>

              {/* Scrollable / Flexible Cards Row with Animated Selection */}
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5 sm:gap-3">
                {currentItems.map((item, idx) => {
                  const isSelected = safeIndex === idx;
                  return (
                    <motion.div
                      key={item.id}
                      onClick={() => handleSelectCard(idx)}
                      animate={{
                        scale: isSelected ? 1.04 : 1,
                        opacity: isSelected ? 1 : 0.72,
                      }}
                      transition={{ duration: 0.3, ease: 'easeOut' }}
                      className={`group relative aspect-[4/5] sm:aspect-square rounded-[18px] sm:rounded-[22px] overflow-hidden bg-[#e8e2d4] cursor-pointer shadow-md transition-shadow duration-300 ${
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
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent pointer-events-none" />

                      {/* Bottom Label */}
                      <div className="absolute bottom-2.5 left-2 right-2 text-left">
                        <span className={`block text-[9px] sm:text-[10px] uppercase tracking-[0.15em] font-medium truncate transition-colors ${
                          isSelected ? 'text-white font-semibold' : 'text-white/80'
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

            {/* Floating Pill Tag with Crossfade Animation */}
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

            {/* Left Edge: Vertical Slide Index Indicators (01 to 05) */}
            <div className="absolute left-6 top-1/2 -translate-y-1/2 z-20 flex flex-col space-y-2.5">
              {currentItems.map((item, idx) => {
                const isActive = safeIndex === idx;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleSelectCard(idx)}
                    className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full text-[10px] font-semibold flex items-center justify-center transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'bg-white text-black shadow-lg scale-110'
                        : 'bg-black/35 backdrop-blur-sm text-white/80 hover:bg-black/50'
                    }`}
                  >
                    {item.numberIndex}
                  </button>
                );
              })}
            </div>

            {/* Bottom Overlay Label with Crossfade */}
            <div className="absolute bottom-6 right-8 text-right z-20">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedItem.name}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="flex flex-col items-end"
                >
                  <span className="text-[11px] uppercase tracking-[0.25em] text-white/90 font-light drop-shadow">
                    Collection &bull; {selectedItem.name}
                  </span>
                  <span className="text-[10px] tracking-wider text-white/70 font-light mt-0.5">
                    {selectedItem.subtitle}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
