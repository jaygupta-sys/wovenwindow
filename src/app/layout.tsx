import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Woven Window — The Poetry of Drapery & Fine Living',
  description: 'Bespoke architectural curtains, luxury upholstery, and heirloom bed linen crafted for distinguished living spaces.',
  keywords: 'luxury curtains, bespoke drapes, premium upholstery, bed sheets, Belgian linen, bouclé fabric, Sarom alternative, Woven Window',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#0c0c0c] text-[#f3ede2] selection:bg-[#c5a880] selection:text-black min-h-screen">
        {children}
      </body>
    </html>
  );
}

