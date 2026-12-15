import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        blush: '#FAF3F0',
        blushSoft: '#F4E6E1',
        dusty: '#E8CFC8',
        rose: '#BD8F87',
        burgundy: '#793F49',
        wine: '#38272B',
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '0.22em',
        luxury: '0.14em',
      },
    },
  },
  plugins: [],
};

export default config;
