'use client';

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenConsultation: () => void;
}

export default function Navbar({ onOpenConsultation }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 right-0 z-40 px-6 sm:px-12 py-7 flex items-center justify-between">
      {/* Brand Logo */}
      <a href="#" className="flex items-center group">
        <img
          src="/logo.png"
          alt="Woven Windows — Home Furnishing"
          className="h-12 sm:h-14 md:h-16 w-auto object-contain filter drop-shadow-[0_1px_6px_rgba(255,255,255,0.35)] transition-all duration-300 group-hover:scale-105"
        />
      </a>

      {/* Center / Right Clean Menu items */}
      <nav className="hidden md:flex items-center space-x-10 text-[11px] uppercase tracking-[0.28em] text-white/80 font-light">
        <a href="#about" className="hover:text-white transition-colors duration-200">
          About Us
        </a>
        <button
          onClick={onOpenConsultation}
          className="hover:text-white transition-colors duration-200 uppercase tracking-[0.28em]"
        >
          Book Consultation
        </button>
        <a href="#contact" className="hover:text-white transition-colors duration-200">
          Contact
        </a>
      </nav>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="md:hidden text-white/90 hover:text-white p-2"
        aria-label="Toggle Menu"
      >
        {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-[#0e0d0c]/98 backdrop-blur-xl z-50 flex flex-col justify-between p-8 sm:p-12 md:hidden">
          <div className="flex items-center justify-between">
            <img
              src="/logo.png"
              alt="Woven Windows"
              className="h-10 w-auto object-contain"
            />
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="text-white/80 hover:text-white p-2"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex flex-col space-y-6 text-base uppercase tracking-[0.25em] text-white/80 font-light">
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-white border-b border-white/10 pb-4"
            >
              About Us
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="text-left uppercase tracking-[0.25em] hover:text-white border-b border-white/10 pb-4"
            >
              Book Consultation
            </button>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-white border-b border-white/10 pb-4"
            >
              Contact
            </a>
          </div>

          <div className="text-xs text-white/40 tracking-widest uppercase">
            © 2026 Woven Window Atelier
          </div>
        </div>
      )}
    </header>
  );
}
