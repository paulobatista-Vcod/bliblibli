import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        viaseven: {
          primary: '#0F1F3D',
          secondary: '#1C3F7A',
          technical: '#6B7280',
        },
      },
      boxShadow: {
        soft: '0 10px 35px rgba(15, 31, 61, 0.12)',
      },
    },
  },
  plugins: [],
};

export default config;
