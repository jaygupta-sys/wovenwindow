'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import CuratedShowcaseGrid from '@/components/CuratedShowcaseGrid';
import AtmosphereSection from '@/components/AtmosphereSection';
import ReelPhilosophySection from '@/components/ReelPhilosophySection';
import OurStorySection from '@/components/OurStorySection';
import SlowerLivingGrid from '@/components/SlowerLivingGrid';
import LetterWorthKeeping from '@/components/LetterWorthKeeping';
import SwatchRequestModal from '@/components/SwatchRequestModal';
import ConsultationBanner from '@/components/ConsultationBanner';
import Footer from '@/components/Footer';
import { FabricItem } from '@/data/fabrics';

interface SwatchSelection {
  id: string;
  fabric: FabricItem;
  color: string;
}

export default function Home() {
  const [swatches, setSwatches] = useState<SwatchSelection[]>([]);
  const [isSwatchModalOpen, setIsSwatchModalOpen] = useState(false);
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);

  const handleAddSwatch = (fabric: FabricItem, color: string) => {
    if (swatches.some((s) => s.id === fabric.id)) return;
    if (swatches.length >= 5) {
      alert('You can select up to 5 complimentary swatches per box. Please open your Swatch Box to finalize your order.');
      setIsSwatchModalOpen(true);
      return;
    }
    setSwatches((prev) => [...prev, { id: fabric.id, fabric, color }]);
  };

  const handleRemoveSwatch = (id: string) => {
    setSwatches((prev) => prev.filter((s) => s.id !== id));
  };

  const handleClearSwatches = () => {
    setSwatches([]);
  };

  const handleSelectCategory = (category: string) => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0e0d0c] text-[#f3ede2]">
      {/* Sleek Minimalist Transparent Overlay Header */}
      <Navbar
        onOpenConsultation={() => setIsConsultationModalOpen(true)}
      />

      <main>
        {/* Fullscreen Hero */}
        <Hero
          onSelectCategory={handleSelectCategory}
        />

        {/* Curated Showcase Bento Grid */}
        <CuratedShowcaseGrid
          onOpenConsultation={() => setIsConsultationModalOpen(true)}
        />

        {/* Where Fabric Becomes Atmosphere Section */}
        <AtmosphereSection
          onOpenConsultation={() => setIsConsultationModalOpen(true)}
        />

        {/* Philosophy Reel Strip Section */}
        <ReelPhilosophySection />

        {/* 04 — Our Story Section */}
        <OurStorySection />

        {/* Slower Living & Timeless Forms 4x2 Grid */}
        <SlowerLivingGrid />

        {/* A letter worth keeping Section */}
        <LetterWorthKeeping
          onOpenConsultation={() => setIsConsultationModalOpen(true)}
        />
      </main>

      {/* Footer */}
      <Footer
        onOpenConsultation={() => setIsConsultationModalOpen(true)}
      />

      {/* Swatch Kit Request Modal */}
      <SwatchRequestModal
        isOpen={isSwatchModalOpen}
        onClose={() => setIsSwatchModalOpen(false)}
        swatches={swatches}
        onRemoveSwatch={handleRemoveSwatch}
        onClearSwatches={handleClearSwatches}
      />

      {/* Dedicated Consultation Modal */}
      {isConsultationModalOpen && (
        <ConsultationBanner
          isOpenModal={true}
          onCloseModal={() => setIsConsultationModalOpen(false)}
        />
      )}
    </div>
  );
}
