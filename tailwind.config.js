/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          gold: {
            DEFAULT: '#C5A880',
            light: '#DCC7AC',
            dark: '#A8875A',
            50: '#FBF9F5',
            100: '#F5F0E8',
            200: '#EBDDCB',
            500: '#C5A880',
            600: '#AD8D63',
          },
          dark: {
            DEFAULT: '#121212',
            surface: '#1A1A1A',
            card: '#222222',
            border: '#2E2E2E',
          },
          cream: {
            DEFAULT: '#F9F7F2',
            soft: '#F4EFEA',
            muted: '#EAE3D9',
          }
        }
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Playfair Display', 'Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

