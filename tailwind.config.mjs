import defaultTheme from 'tailwindcss/defaultTheme';
import typography from '@tailwindcss/typography';
import { brandColors } from './src/config/theme.mjs';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Edit the palette in src/config/theme.mjs
        brand: brandColors
      },
      fontFamily: {
        display: ['"Barlow Condensed"', ...defaultTheme.fontFamily.sans],
        body: ['"Source Sans 3"', ...defaultTheme.fontFamily.sans]
      },
      boxShadow: {
        soft: '0 12px 30px -18px rgba(15, 23, 42, 0.45)',
        panel: '0 18px 44px -26px rgba(15, 23, 42, 0.45)'
      }
    }
  },
  plugins: [typography]
};
