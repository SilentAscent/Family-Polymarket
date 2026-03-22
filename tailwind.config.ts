import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './data/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#0f172a',
        slateGlass: 'rgba(15, 23, 42, 0.72)',
        accent: '#2563eb',
        mint: '#10b981',
        rose: '#f43f5e',
        gold: '#f59e0b',
      },
      boxShadow: {
        panel: '0 18px 45px rgba(15, 23, 42, 0.08)',
        glow: '0 8px 30px rgba(37, 99, 235, 0.16)',
      },
      backgroundImage: {
        hero: 'radial-gradient(circle at top left, rgba(37, 99, 235, 0.20), transparent 35%), radial-gradient(circle at top right, rgba(16, 185, 129, 0.18), transparent 28%), linear-gradient(180deg, #f8fafc 0%, #eef2ff 100%)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
