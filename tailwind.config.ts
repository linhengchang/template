import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#0f766e',
          light: '#14b8a6',
          dark: '#115e59'
        }
      },
      boxShadow: {
        panel: '0 12px 40px rgba(15, 23, 42, 0.08)'
      },
      backgroundImage: {
        'hero-grid':
          'radial-gradient(circle at 1px 1px, rgba(15, 118, 110, 0.14) 1px, transparent 0)'
      }
    }
  },
  plugins: []
};

export default config;
