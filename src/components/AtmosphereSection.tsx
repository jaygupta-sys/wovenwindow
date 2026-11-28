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
  headline?: string;
}

// 1. CURTAINS (100% Curtains & Drapes like Sarom's Artemis & Gravia)
const CURTAINS_ITEMS: AtmosphereItem[] = [
  {
    id: 'curtain-artemis',
    name: 'ARTEMIS',
    category: 'curtains',
    tag: '• WIDER WIDTH SHEER',
    subtitle: 'Wider Width Open Sheer Weave',
    headline: 'Introducing,\nARTEMIS',
    thumbnail: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=85',
    featuredImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=85',
    numberIndex: '01'
  },
  {
    id: 'curtain-bravia',
    name: 'BRAVIA',
    category: 'curtains',
    tag: '• LINEN DRAPERY',
    subtitle: 'Floor-to-Ceiling Ripple Drop',
    headline: 'Introducing,\nBRAVIA',
    thumbnail: '/reel-window-luxury.jpg',
    featuredImage: '/reel-window-luxury.jpg',
    numberIndex: '02'
  },
  {
    id: 'curtain-gravia',
    name: 'GRAVIA',
    category: 'curtains',
    tag: '• JACQUARD DRAPE',
    subtitle: 'Fine Spring Jacquard & Sheers',
    headline: 'Introducing,\nGRAVIA',
    thumbnail: '/reel-jalandhar-sheers.jpg',
    featuredImage: '/reel-jalandhar-sheers.jpg',
    numberIndex: '03'
  },
  {
    id: 'curtain-silk',
    name: 'AURA SILK',
    category: 'curtains',
    tag: '• RAW SILK SHEER',
    subtitle: 'Diffuse Architectural Daylight',
    headline: 'Introducing,\nAURA SILK',
    thumbnail: '/reel-jalandhar-enhanced.jpg',
    featuredImage: '/reel-jalandhar-enhanced.jpg',
    numberIndex: '04'
  },
  {
    id: 'curtain-nordic',
    name: 'NORDIC BLACKOUT',
    category: 'curtains',
    tag: '• ACOUSTIC LINEN',
    subtitle: 'Sound Softening Pinch Pleats',
    headline: 'Introducing,\nNORDIC',
    thumbnail: '/story-fabric-texture.jpg',
    featuredImage: '/story-fabric-texture.jpg',
    numberIndex: '05'
  }
];

// 2. UPHOLSTERY (100% Sofas, Daybeds & Seating Couture)
const UPHOLSTERY_ITEMS: AtmosphereItem[] = [
  {
    id: 'upholstery-amy',
    name: 'AMY',
    category: 'upholstery',
    tag: '• ROYAL VELVET',
    subtitle: 'Sculptural Daybed & Modern Lounge',
    headline: 'Introducing,\nAMY',
    thumbnail: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=85',
    featuredImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1600&q=85',
    numberIndex: '01'
  },
  {
    id: 'upholstery-boucle',
    name: 'HESTIA',
    category: 'upholstery',
    tag: '• HEAVY BOUCLÉ',
    subtitle: 'Architectural Seating Weave',
    headline: 'Introducing,\nHESTIA',
    thumbnail: '/grid-chair.jpg',
    featuredImage: '/grid-chair.jpg',
    numberIndex: '02'
  },
  {
    id: 'upholstery-siena',
    name: 'SIENA',
    category: 'upholstery',
    tag: '• VEGAN SUEDE',
    subtitle: 'Heavy Ottoman & Sectional Fabric',
    headline: 'Introducing,\nSIENA',
    thumbnail: '/grid-ottoman.jpg',
    featuredImage: '/grid-ottoman.jpg',
    numberIndex: '03'
  },
  {
    id: 'upholstery-terra',
    name: 'TERRA',
    category: 'upholstery',
    tag: '• WOVEN JACQUARD',
    subtitle: 'Curated Accent Pillows & Cushions',
    headline: 'Introducing,\nTERRA',
    thumbnail: '/grid-cushions.jpg',
    featuredImage: '/grid-cushions.jpg',
    numberIndex: '04'
  },
  {
    id: 'upholstery-tweed',
    name: 'VERONA',
    category: 'upholstery',
    tag: '• 100K MARTINDALE',
    subtitle: 'Commercial Grade Structured Tweed',
    headline: 'Introducing,\nVERONA',
    thumbnail: '/grid-tweed.jpg',
    featuredImage: '/grid-tweed.jpg',
    numberIndex: '05'
  }
];

// 3. BEDSHEETS (100% Bedsheets, Egyptian Cotton & Bedding Couture)
const BEDSHEETS_ITEMS: AtmosphereItem[] = [
  {
    id: 'bedsheet-bare',
    name: 'BARE EARTH',
    category: 'bedsheets',
    tag: '• EGYPTIAN COTTON',
    subtitle: 'Heirloom Combed Weave 800TC',
    headline: 'Introducing,\nBARE EARTH',
    thumbnail: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=85',
    featuredImage: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=85',
    numberIndex: '01'
  },
  {
    id: 'bedsheet-linen',
    name: 'PORTO LINEN',
    category: 'bedsheets',
    tag: '• PURE FRENCH LINEN',
    subtitle: 'Stonewashed Relaxed Duvet Sets',
    headline: 'Introducing,\nPORTO',
    thumbnail: '/grid-bedding.jpg',
    featuredImage: '/grid-bedding.jpg',
    numberIndex: '02'
  },
  {
    id: 'bedsheet-sateen',
    name: 'IVORY SATEEN',
    category: 'bedsheets',
    tag: '• SILK SATEEN 1000TC',
    subtitle: 'Liquid Lustre Hotel Finish',
    headline: 'Introducing,\nIVORY',
    thumbnail: '/first.jpeg',
    featuredImage: '/first.jpeg',
    numberIndex: '03'
  },
  {
    id: 'bedsheet-percale',
    name: 'CRISP PERCALE',
    category: 'bedsheets',
    tag: '• ORGANIC PERCALE',
    subtitle: 'Cool Matte Breathable Weave',
    headline: 'Introducing,\nPERCALE',
    thumbnail: '/third.jpeg',
    featuredImage: '/third.jpeg',
    numberIndex: '04'
  },
  {
    id: 'bedsheet-heirloom',
    name: 'VALIANT DUVET',
    category: 'bedsheets',
    tag: '• ARCHITECTURAL BEDDING',
    subtitle: 'Pure Restorative Layering',
    headline: 'Introducing,\nVALIANT',
    thumbnail: '/fourth.jpeg',
    featuredImage: '/fourth.jpeg',
    numberIndex: '05'
  }
];

// 4. ALL (Curated combination: 1st Curtains, 2nd Sofa/Upholstery, 3rd Bedsheets, 4th Bouclé Chair, 5th Drapery)
const ALL_ITEMS: AtmosphereItem[] = [
  {
    id: 'all-curtains-1',
    name: 'ARTEMIS',
    category: 'curtains',
    tag: '• WIDER WIDTH SHEER',
    subtitle: 'Wider Width Open Sheer Weave',
    headline: 'Introducing,\nARTEMIS',
    thumbnail: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=85',
    featuredImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=85',
    numberIndex: '01'
  },
  {
    id: 'all-upholstery-1',
    name: 'AMY',
    category: 'upholstery',
    tag: '• VELVET LOUNGE',
    subtitle: 'Sculptural Daybed & Lounge',
    headline: 'Introducing,\nAMY',
    thumbnail: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=85',
    featuredImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1600&q=85',
    numberIndex: '02'
  },
  {
    id: 'all-bedding-1',
    name: 'BARE EARTH',
    category: 'bedsheets',
    tag: '• EGYPTIAN COTTON',
    subtitle: 'Heirloom Combed Weave 800TC',
    headline: 'Introducing,\nBARE EARTH',
    thumbnail: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=85',
    featuredImage: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=85',
    numberIndex: '03'
  },
  {
    id: 'all-chair-1',
    name: 'HESTIA',
    category: 'upholstery',
    tag: '• BOUCLÉ ARMCHAIR',
    subtitle: 'Tactile Accent Seating Couture',
    headline: 'Introducing,\nHESTIA',
    thumbnail: '/grid-chair.jpg',
    featuredImage: '/grid-chair.jpg',
    numberIndex: '04'
  },
  {
    id: 'all-curtain-2',
    name: 'BRAVIA',
    category: 'curtains',
    tag: '• LINEN DRAPERY',
    subtitle: 'Floor-to-Ceiling Ripple Drop',
    headline: 'Introducing,\nBRAVIA',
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
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  // Dynamic category list
  const currentItems = 
    activeTab === 'curtains'
      ? CURTAINS_ITEMS
      : activeTab === 'upholstery'
      ? UPHOLSTERY_ITEMS
      : activeTab === 'bedsheets'
      ? BEDSHEETS_ITEMS
      : ALL_ITEMS;

  const safeIndex = selectedIndex >= currentItems.length ? 0 : selectedIndex;
  const selectedItem = currentItems[safeIndex];

  // Carousel window of 3 cards starting from a window offset
  const [windowStart, setWindowStart] = useState(0);
  const visibleCardsCount = 3;

  const handleTabChange = (tab: 'all' | 'curtains' | 'upholstery' | 'bedsheets') => {
    setActiveTab(tab);
    setSelectedIndex(0);
    setWindowStart(0);
    setDirection(1);
  };

  const handleNext = () => {
    setDirection(1);
    setSelectedIndex((prev) => (prev + 1) % currentItems.length);
    setWindowStart((prev) => (prev + 1) % currentItems.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setSelectedIndex((prev) => (prev - 1 + currentItems.length) % currentItems.length);
    setWindowStart((prev) => (prev - 1 + currentItems.length) % currentItems.length);
  };

  const handleSelectCard = (actualIndex: number) => {
    setDirection(actualIndex > safeIndex ? 1 : -1);
    setSelectedIndex(actualIndex);
  };

  // Get the 3 visible cards in loop
  const visibleItems = [0, 1, 2].map((offset) => {
    const itemIndex = (windowStart + offset) % currentItems.length;
    return {
      item: currentItems[itemIndex],
      actualIndex: itemIndex,
    };
  });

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
        
        {/* Subtle section label like Sarom 03 — COLLECTIONS */}
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#8c8275] font-light">
            03 — COLLECTIONS
          </span>
          <div className="h-[1px] w-24 bg-[#dfd8ca]" />
        </div>

        {/* Top Header Filter Bar (Matching Sarom Reference Image) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          
          {/* Left: Filter Tabs Pill */}
          <div className="inline-flex items-center p-1 rounded-full bg-[#ede8dc]/80 border border-[#dfd8ca]">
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
          
          {/* Left Column: 3-Card Carousel + Signature Headline */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            
            {/* 3 Large Rounded Cards Carousel with Navigation Arrows */}
            <div className="relative">
              
              {/* Left Arrow Button */}
              <button
                onClick={handlePrev}
                aria-label="Previous Item"
                className="absolute -left-3.5 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-white/95 hover:bg-white text-black shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer border border-[#dfd8ca]"
              >
                <ChevronLeft className="w-4 h-4 text-black" />
              </button>

              {/* Right Arrow Button */}
              <button
                onClick={handleNext}
                aria-label="Next Item"
                className="absolute -right-3.5 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-white/95 hover:bg-white text-black shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer border border-[#dfd8ca]"
              >
                <ChevronRight className="w-4 h-4 text-black" />
              </button>

              {/* 3 Big Rounded Cards Grid (Exact Sarom proportion & framing) */}
              <div className="grid grid-cols-3 gap-3 sm:gap-4">
                {visibleItems.map(({ item, actualIndex }) => {
                  const isSelected = safeIndex === actualIndex;
                  return (
                    <motion.div
                      key={`${item.id}-${actualIndex}`}
                      onClick={() => handleSelectCard(actualIndex)}
                      animate={{
                        scale: isSelected ? 1.02 : 1,
                        opacity: isSelected ? 1 : 0.85,
                      }}
                      transition={{ duration: 0.3, ease: 'easeOut' }}
                      className={`group relative aspect-[3.2/4.4] rounded-[24px] sm:rounded-[28px] overflow-hidden bg-[#e8e2d4] cursor-pointer shadow-md transition-shadow duration-300 ${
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
                      
                      {/* Gradient overlay for text contrast */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30 pointer-events-none" />

                      {/* Top Typography like Sarom: "Introducing, ARTEMIS" */}
                      <div className="absolute top-3.5 left-3.5 right-3.5 text-left pointer-events-none">
                        <span className="block text-[8px] sm:text-[9px] uppercase tracking-[0.2em] text-white/80 font-light">
                          Introducing,
                        </span>
                        <h4 className="font-serif text-sm sm:text-base text-white tracking-wider font-normal leading-tight">
                          {item.name}
                        </h4>
                      </div>

                      {/* Bottom Subtitle / Tag */}
                      <div className="absolute bottom-3 left-3.5 right-3.5 text-left">
                        <span className="block text-[8px] sm:text-[9px] uppercase tracking-[0.15em] text-white/90 font-medium truncate">
                          {item.tag.replace('• ', '')}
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

          {/* Right Column: Massive Featured Showcase Piece (Sarom style large panel with typography) */}
          <div className="lg:col-span-6 relative rounded-[32px] sm:rounded-[38px] overflow-hidden bg-[#ebe4d6] min-h-[460px] sm:min-h-[560px] shadow-2xl flex items-center justify-center group">
            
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
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25 pointer-events-none" />
              </motion.div>
            </AnimatePresence>

            {/* Top Right Big Title like in Sarom image: "Introducing, ARTEMIS" */}
            <div className="absolute top-8 right-8 z-20 text-right">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedItem.name}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="block text-xs uppercase tracking-[0.25em] text-white/80 italic font-serif">
                    Introducing,
                  </span>
                  <h3 className="text-3xl sm:text-5xl font-serif text-white tracking-wider font-normal drop-shadow-md">
                    {selectedItem.name}
                  </h3>
                  
                  {/* Floating Pill Tag (• WIDER WIDTH SHEER) */}
                  <div className="mt-2 flex justify-end">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-white/95 backdrop-blur-md shadow-md text-[10px] uppercase tracking-[0.2em] text-[#1c1916] font-medium">
                      {selectedItem.tag}
                    </span>
                  </div>
                </motion.div>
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

            {/* Bottom Overlay Label with Subtitle */}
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
                  <span className="text-[11px] uppercase tracking-[0.25em] text-white/95 font-medium drop-shadow">
                    Woven Window Atelier &bull; {selectedItem.name}
                  </span>
                  <span className="text-[11px] tracking-wider text-white/80 font-light mt-0.5 drop-shadow">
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
