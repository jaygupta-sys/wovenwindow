'use client';

import React, { useState } from 'react';
import { FABRICS_DATA, FabricItem } from '@/data/fabrics';
import { Plus, Check, Eye, SlidersHorizontal, Sparkles } from 'lucide-react';

interface FabricExplorerProps {
  onAddSwatch: (fabric: FabricItem, color: string) => void;
  swatchList: { id: string }[];
  onPreviewInRoom: (fabric: FabricItem) => void;
  selectedBrandFilter?: string | null;
  onClearBrandFilter?: () => void;
}

export default function FabricExplorer({
  onAddSwatch,
  swatchList,
  onPreviewInRoom,
  selectedBrandFilter,
  onClearBrandFilter,
}: FabricExplorerProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedColors, setSelectedColors] = useState<{ [key: string]: string }>({});

  const categories = [
    { id: 'all', label: 'All Textures' },
    { id: 'curtains', label: 'Curtains & Drapes' },
    { id: 'upholstery', label: 'Upholstery & Fabrics' },
    { id: 'bedding', label: 'Heirloom Bedding' },
    { id: 'sheers', label: 'Ethereal Sheers' },
  ];

  const filteredFabrics = FABRICS_DATA.filter((fabric) => {
    const matchesCategory = activeCategory === 'all' || fabric.category === activeCategory;
    const matchesBrand = !selectedBrandFilter || fabric.brandHouse === selectedBrandFilter;
    return matchesCategory && matchesBrand;
  });

  const handleColorSelect = (fabricId: string, colorName: string) => {
    setSelectedColors((prev) => ({ ...prev, [fabricId]: colorName }));
  };

  return (
    <section id="fabrics" className="py-24 bg-[#0c0c0c] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-[#c5a880] text-xs uppercase tracking-[0.25em] mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Fabric Library</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#faf7f2] font-normal tracking-wide">
              Textile Mastery & Drapes
            </h2>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider transition-all duration-300 ${
                  activeCategory === cat.id
                    ? 'bg-[#c5a880] text-black font-semibold shadow-lg shadow-[#c5a880]/20'
                    : 'bg-[#181410] text-[#b8ab9a] hover:text-[#faf7f2] hover:bg-[#252019] border border-[#2e261e]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Active Brand Filter Notice */}
        {selectedBrandFilter && (
          <div className="mb-8 p-3 rounded-lg bg-[#1a1510] border border-[#c5a880]/40 flex items-center justify-between">
            <span className="text-xs text-[#e5dbcb]">
              Filtered by Design House: <strong className="text-[#c5a880]">{selectedBrandFilter}</strong>
            </span>
            <button
              onClick={onClearBrandFilter}
              className="text-xs text-[#a89988] hover:text-white underline"
            >
              Clear Filter
            </button>
          </div>
        )}

        {/* Fabrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredFabrics.map((fabric) => {
            const currentColor = selectedColors[fabric.id] || fabric.colors[0]?.name;
            const isAdded = swatchList.some((s) => s.id === fabric.id);

            return (
              <div
                key={fabric.id}
                className="group rounded-2xl overflow-hidden bg-[#141210] border border-[#272017] hover:border-[#c5a880]/50 transition-all duration-500 flex flex-col justify-between shadow-xl"
              >
                {/* Image & Quick Action */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
                  <img
                    src={fabric.image}
                    alt={fabric.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141210] via-transparent to-transparent opacity-80" />

                  {/* Tag Pill */}
                  {fabric.tag && (
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-[#c5a880]/30 text-[10px] uppercase tracking-widest text-[#e4d3ba]">
                        {fabric.tag}
                      </span>
                    </div>
                  )}

                  {/* Room Preview Hover Button */}
                  <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                      onClick={() => onPreviewInRoom(fabric)}
                      className="px-3.5 py-2 rounded-full bg-black/80 hover:bg-[#c5a880] text-[#faf7f2] hover:text-black backdrop-blur-md text-xs tracking-wider uppercase flex items-center gap-1.5 transition-colors border border-white/20"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Room View</span>
                    </button>
                  </div>
                </div>

                {/* Fabric Info */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-[11px] uppercase tracking-widest text-[#a89b8b] mb-1">
                      <span>{fabric.brandHouse}</span>
                      <span>{fabric.translucency || fabric.rubCount}</span>
                    </div>

                    <h3 className="font-serif text-2xl text-[#faf7f2] mb-2 group-hover:text-[#c5a880] transition-colors">
                      {fabric.name}
                    </h3>

                    <p className="text-xs text-[#9d9082] line-clamp-2 leading-relaxed mb-4">
                      {fabric.description}
                    </p>

                    <div className="text-[11px] text-[#b8ab99] space-y-1 mb-5">
                      <p><span className="text-[#7d7164]">Composition:</span> {fabric.material}</p>
                      <p><span className="text-[#7d7164]">Texture:</span> {fabric.texture}</p>
                    </div>
                  </div>

                  {/* Color Swatch Selector & Order Action */}
                  <div className="pt-4 border-t border-[#231b14] space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-[#9b8d7e]">
                        Shade: <span className="text-[#e2d5c4] font-medium">{currentColor}</span>
                      </span>
                      <div className="flex items-center space-x-1.5">
                        {fabric.colors.map((color) => (
                          <button
                            key={color.name}
                            onClick={() => handleColorSelect(fabric.id, color.name)}
                            style={{ backgroundColor: color.hex }}
                            className={`w-4 h-4 rounded-full border transition-all ${
                              currentColor === color.name
                                ? 'scale-125 border-[#c5a880] ring-2 ring-[#c5a880]/30'
                                : 'border-black/50 opacity-80 hover:opacity-100'
                            }`}
                            title={color.name}
                            aria-label={color.name}
                          />
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => onAddSwatch(fabric, currentColor)}
                      disabled={isAdded}
                      className={`w-full py-3 rounded-lg text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2 transition-all duration-300 ${
                        isAdded
                          ? 'bg-[#1b2b20] border border-[#2d5239] text-[#71cf8d] cursor-default'
                          : 'bg-[#1e1913] hover:bg-[#c5a880] text-[#e8dfd3] hover:text-black border border-[#3d3326] hover:border-[#c5a880]'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Swatch Added In Kit</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4" />
                          <span>Order Free Swatch</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

