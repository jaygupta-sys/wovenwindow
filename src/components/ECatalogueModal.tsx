'use client';

import React from 'react';
import { E_CATALOGUES, ECatalogue } from '@/data/fabrics';
import { X, BookOpen, Download, ExternalLink, Sparkles } from 'lucide-react';

interface ECatalogueModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenConsultation: () => void;
}

export default function ECatalogueModal({
  isOpen,
  onClose,
  onOpenConsultation,
}: ECatalogueModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-4xl bg-[#120f0c] border border-[#2e261e] rounded-3xl p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-[#1c1813] text-[#b8a998] hover:text-white hover:bg-[#2c241c] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 text-[#c5a880] text-xs uppercase tracking-[0.25em] mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Digital Archive</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-4xl text-[#faf7f2] font-normal tracking-wide">
            Digital e-Catalogues & Spec Books
          </h2>
          <p className="text-xs sm:text-sm text-[#a89b8b] mt-1">
            Browse our complete textile collections, technical specifications, and architectural lookbooks.
          </p>
        </div>

        {/* Catalogue Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
          {E_CATALOGUES.map((catalogue: ECatalogue) => (
            <div
              key={catalogue.id}
              className="group flex flex-col rounded-2xl overflow-hidden bg-[#181410] border border-[#2b2219] hover:border-[#c5a880]/60 transition-all duration-300"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                <img
                  src={catalogue.coverImage}
                  alt={catalogue.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#181410] via-black/30 to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-black/70 backdrop-blur-md text-[10px] uppercase tracking-widest text-[#c5a880] border border-[#c5a880]/20">
                  {catalogue.season}
                </span>
                <span className="absolute bottom-3 right-3 text-[11px] text-[#ded3c5]">
                  {catalogue.pages} Pages
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#9c8e7e]">
                    {catalogue.category}
                  </span>
                  <h3 className="font-serif text-lg text-[#faf7f2] mt-1 mb-4 group-hover:text-[#c5a880] transition-colors">
                    {catalogue.title}
                  </h3>
                </div>

                <div className="flex items-center gap-3 pt-3 border-t border-[#261e16]">
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      alert(`Opening digital interactive reader for "${catalogue.title}"...`);
                    }}
                    className="flex-1 py-2 rounded-lg bg-[#221c16] hover:bg-[#c5a880] text-[#e5dbcc] hover:text-black text-xs uppercase tracking-wider font-semibold text-center flex items-center justify-center gap-1.5 transition-colors border border-[#3b3024]"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Flipbook View</span>
                  </a>

                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      alert(`Downloading high-resolution PDF for "${catalogue.title}"...`);
                    }}
                    className="p-2 rounded-lg bg-[#221c16] hover:bg-[#c5a880] text-[#e5dbcc] hover:text-black transition-colors border border-[#3b3024]"
                    title="Download PDF Spec Book"
                  >
                    <Download className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trade Note Footer */}
        <div className="p-4 rounded-xl bg-[#1b1611] border border-[#33291d] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#baa996] text-center sm:text-left">
            Require physical hardbound binder swatch books for your architectural practice or design studio?
          </p>
          <button
            onClick={() => {
              onClose();
              onOpenConsultation();
            }}
            className="px-4 py-2 rounded-full bg-[#c5a880] hover:bg-[#d6be9f] text-black text-xs uppercase tracking-wider font-semibold transition-all shrink-0"
          >
            Request Studio Binder Kit
          </button>
        </div>
      </div>
    </div>
  );
}

