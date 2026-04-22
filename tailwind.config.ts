import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Noto Sans KR', 'sans-serif'],
      },
      colors: {
        kpink: {
          50: '#FFF0F5',
          100: '#FFD6E8',
          200: '#FFB3D1',
          400: '#FF6B9D',
          500: '#FF4785',
          600: '#E0306A',
        },
        kpurple: {
          100: '#F0E0FF',
          300: '#C77DFF',
          500: '#9B51E0',
          700: '#6B21A8',
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};

export default config;
