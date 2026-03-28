/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#f5a623',
          dark: '#d4891a',
          light: '#fff3d6',
        },
        secondary: {
          DEFAULT: '#1f2937',
          light: '#374151',
        },
        accent: '#4a90d9',
      },
      fontFamily: {
        sans: ['Inter', 'Segoe UI', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '10px',
        lg: '16px',
      },
      boxShadow: {
        card: '0 1px 3px rgba(0,0,0,0.08)',
        md: '0 4px 16px rgba(0,0,0,0.10)',
        lg: '0 10px 40px rgba(0,0,0,0.14)',
        primary: '0 4px 12px rgba(245,166,35,0.4)',
      },
      maxWidth: {
        container: '1280px',
      },
    },
  },
  plugins: [],
};
