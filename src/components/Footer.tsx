"use client";

import React from "react";
import DoodleCrewFooter from "@/components/ui/doodle-crew-footer";

interface FooterProps {
  onOpenConsultation?: () => void;
}

export default function Footer({ onOpenConsultation }: FooterProps) {
  return (
    <footer className="bg-[#0c0a09] text-[#e8e2d8] p-0 m-0 overflow-hidden relative selection:bg-[#c5a880] selection:text-black">
      <div className="w-full px-0 mx-0">
        <DoodleCrewFooter
          wordmark="WOVEN WINDOW"
          brand="WOVEN WINDOW"
          blurb="Curating artisanal fabrics, bespoke drapery and timeless home couture crafted for modern living."
          tagline="Handcrafted fabrics that shape everyday living."
          preset="night"
          palette={{
            background: "#0c0a09",
            ink: "#ede7db",
            accent: "#c5a880",
          }}
          columns={[]}
          actions={[
            {
              label: "Book Consultation",
              variant: "solid",
              icon: "heart",
              onClick: onOpenConsultation,
            },
          ]}
          copyright="© 2026 Woven Window Pvt. Ltd. Founded by Mayank Gupta."
          legal={[
            { label: "Privacy Policy", href: "#" },
            { label: "Terms of Atelier", href: "#" },
          ]}
          socials={[
            { label: "Instagram", href: "https://www.instagram.com/wovenwindows.in/" },
            { label: "WhatsApp", href: "https://wa.me/919914893166" },
          ]}
          crew={[
            { kind: "yeti", letter: 0, seat: "front", offset: -0.25, name: "Bruno", says: "Crafted by Woven Window." },
            { kind: "bird", letter: 2, seat: "top", offset: 0.05, name: "Pip", says: "Pure natural linen." },
            { kind: "mushroom", letter: 4, seat: "front", offset: 0.1, scale: 0.95, name: "Morel", says: "Softest velvet." },
            { kind: "kid", letter: 6, seat: "top", offset: -0.05, name: "Juno", says: "Atelier living!" },
            { kind: "ghost", letter: 8, seat: "behind", offset: 0, name: "Boo", says: "Bespoke curtains for you." },
            { kind: "cat", letter: 11, seat: "front", offset: 0.35, flip: true, name: "Patch", says: "Visit us in Jalandhar." },
          ]}
          height="auto"
          className="bg-[#0c0a09] text-[#ede7db]"
        />
      </div>
    </footer>
  );
}
