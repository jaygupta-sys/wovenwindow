'use client';

import React, { useState } from 'react';
import { Sparkles, Sun, Moon, ArrowRight, Eye, Check } from 'lucide-react';

interface Preset {
  id: string;
  roomName: string;
  fabricName: string;
  category: string;
  colorName: string;
  dayImage: string;
  nightImage: string;
  description: string;
  fabricTag: string;
}

const PRESETS: Preset[] = [
  {
    id: 'room-1',
    roomName: 'High-Ceiling Living Sanctuary',
    fabricName: 'Valetta Belgian Linen Sheer',
    category: 'Curtains & Drapes',
    colorName: 'Alabaster Gold',
    dayImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80',
    nightImage: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80',
    description: 'Natural linen sheers filtering natural daylight, imparting a serene, breathable luxury aesthetic.',
    fabricTag: 'Floor-to-Ceiling Drapery'
  },
  {
    id: 'room-2',
    roomName: 'Curated Velvet Master Suite',
    fabricName: 'Grand Chambord Velvet (Blackout)',
    category: 'Acoustic Curtains',
    colorName: 'Imperial Forest Emerald',
    dayImage: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=80',
    nightImage: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1600&q=80',
    description: 'Substantial acoustic blackout drapery with deep fluid folds for supreme tranquility and light isolation.',
    fabricTag: '100% Thermal Blackout'
  },
  {
    id: 'room-3',
    roomName: 'Minimalist Bouclé Lounge',
    fabricName: 'Montmartre Heavy Bouclé',
    category: 'Custom Upholstery',
    colorName: 'Desert Cream Taupe',
    dayImage: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1600&q=80',
    nightImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1600&q=80',
    description: 'Sculptural organic sofa upholstered in chunky high-rub bouclé yarn that resists pilling and wear.',
    fabricTag: '75,000 Martindale Rubs'
  }
];

interface VirtualStudioProps {
  onOpenConsultation: () => void;
}

export default function VirtualStudio({ onOpenConsultation }: VirtualStudioProps) {
  const [selectedPreset, setSelectedPreset] = useState<Preset>(PRESETS[0]);
  const [isNightMode, setIsNightMode] = useState<boolean>(false);

  return (
    <section id="visualizer" className="py-24 bg-[#0a0908] border-t border-[#1c1813] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Title */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div className="inline-flex items-center gap-2 text-[#c5a880] text-xs uppercase tracking-[0.25em] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Fabric Studio</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#faf7f2] font-normal tracking-wide mb-4">
            Visualize In Discerning Spaces
          </h2>
          <p className="text-sm sm:text-base text-[#a89b8b] font-light leading-relaxed">
            Experience how our drapery textures interact with natural sunlight and ambient evening warmth.
          </p>
        </div>

        {/* Visualizer Display Box */}
        <div className="rounded-3xl overflow-hidden bg-[#14110e] border border-[#2e261d] shadow-2xl">
          {/* Main View Area */}
          <div className="relative aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden bg-black">
            <img
              src={isNightMode ? selectedPreset.nightImage : selectedPreset.dayImage}
              alt={selectedPreset.roomName}
              className="w-full h-full object-cover transition-opacity duration-700 ease-in-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />

            {/* Room Mode Toggle: Day vs Evening */}
            <div className="absolute top-6 right-6 z-20 flex items-center bg-black/60 backdrop-blur-md rounded-full p-1.5 border border-white/10">
              <button
                onClick={() => setIsNightMode(false)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs uppercase tracking-wider transition-all ${
                  !isNightMode
                    ? 'bg-[#c5a880] text-black font-semibold'
                    : 'text-[#d6c7b6] hover:text-white'
                }`}
              >
                <Sun className="w-3.5 h-3.5" />
                <span>Daylight</span>
              </button>
              <button
                onClick={() => setIsNightMode(true)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs uppercase tracking-wider transition-all ${
                  isNightMode
                    ? 'bg-[#c5a880] text-black font-semibold'
                    : 'text-[#d6c7b6] hover:text-white'
                }`}
              >
                <Moon className="w-3.5 h-3.5" />
                <span>Evening Glow</span>
              </button>
            </div>

            {/* In-Picture Room Overlay details */}
            <div className="absolute bottom-6 left-6 right-6 z-20 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="bg-black/60 backdrop-blur-md p-4 sm:p-5 rounded-xl border border-white/10 max-w-lg">
                <span className="text-[10px] uppercase tracking-widest text-[#c5a880] font-medium">
                  {selectedPreset.fabricTag}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl text-[#faf6ee] mt-1 mb-1">
                  {selectedPreset.roomName}
                </h3>
                <p className="text-xs text-[#d1c3b2] font-light leading-relaxed">
                  {selectedPreset.description}
                </p>
                <div className="mt-3 flex items-center gap-3 text-[11px] text-[#baa996]">
                  <span>Fabric: <strong className="text-white">{selectedPreset.fabricName}</strong></span>
                  <span>•</span>
                  <span>Shade: <strong className="text-white">{selectedPreset.colorName}</strong></span>
                </div>
              </div>

              <button
                onClick={onOpenConsultation}
                className="self-start md:self-end px-5 py-3 rounded-full bg-[#c5a880] hover:bg-[#d6be9f] text-black font-semibold text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg transition-all"
              >
                <span>Request Moodboard Consultation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Preset Selector Thumbnails */}
          <div className="p-6 bg-[#16120e] border-t border-[#292219]">
            <p className="text-xs uppercase tracking-widest text-[#9b8d7e] mb-4">
              Select Curated Space Setting:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => setSelectedPreset(preset)}
                  className={`p-3 rounded-xl border text-left flex items-center gap-3 transition-all ${
                    selectedPreset.id === preset.id
                      ? 'bg-[#221b14] border-[#c5a880] ring-1 ring-[#c5a880]'
                      : 'bg-[#181410] border-[#292219] hover:border-[#42372a]'
                  }`}
                >
                  <img
                    src={preset.dayImage}
                    alt={preset.roomName}
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                  <div>
                    <p className="text-xs font-serif text-[#faf7f2] font-medium">
                      {preset.roomName}
                    </p>
                    <p className="text-[10px] text-[#a89b8a] uppercase tracking-wider">
                      {preset.fabricName}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

