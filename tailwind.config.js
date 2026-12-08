/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      screens: {
        xs: '475px',
      },
      colors: {
        brand: {
          50: '#FDF6F7',
          100: '#F7E3E8',
          200: '#ECC0CB',
          300: '#D98599',
          400: '#C05670',
          500: '#A83250', // Soft Burgundy
          600: '#941938',
          700: '#800020', // Primary Maroon
          800: '#6E001B',
          900: '#5C0017', // Dark Maroon Hover
          950: '#3D000F',
          DEFAULT: '#800020',
        },
        primary: {
          DEFAULT: '#800020',
          hover: '#5C0017',
          light: '#FDF6F7',
        },
        secondary: {
          DEFAULT: '#292329', // Charcoal
          light: '#524752',
        },
        accent: {
          DEFAULT: '#A83250', // Soft Burgundy
          light: '#D98599',
          gold: '#D4AF37',    // Champagne Gold
          'gold-light': '#E8CC6B',
          'gold-dark': '#B38F22',
        },
        ivory: '#F8F5F2',
        charcoal: '#292329',
        'border-light': '#E9E1E3',
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'brand': '0 10px 30px -10px rgba(128, 0, 32, 0.25)',
        'brand-lg': '0 20px 40px -15px rgba(128, 0, 32, 0.30)',
        'glow': '0 0 25px -5px rgba(128, 0, 32, 0.30)',
        'glow-lg': '0 0 50px -10px rgba(128, 0, 32, 0.35)',
        'glass': '0 8px 32px 0 rgba(41, 35, 41, 0.06)',
        'glass-dark': '0 8px 32px 0 rgba(0, 0, 0, 0.35)',
        'card-hover': '0 18px 42px -12px rgba(128, 0, 32, 0.14)',
      },
      animation: {
        'gradient-x': 'gradient-x 15s ease infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'float-fast': 'float 4s ease-in-out infinite',
        'pulse-subtle': 'pulse-subtle 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'spin-slow': 'spin 8s linear infinite',
        'blob': 'blob 10s infinite',
        'fade-in-up': 'fade-in-up 0.6s ease-out forwards',
        'slide-in-left': 'slide-in-left 0.5s ease-out forwards',
        'scale-in': 'scale-in 0.4s ease-out forwards',
      },
      keyframes: {
        'gradient-x': {
          '0%, 100%': { 'background-size': '200% 200%', 'background-position': 'left center' },
          '50%': { 'background-size': '200% 200%', 'background-position': 'right center' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'pulse-subtle': {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.75 },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'blob': {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        },
        'fade-in-up': {
          '0%': { opacity: 0, transform: 'translateY(24px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        'slide-in-left': {
          '0%': { opacity: 0, transform: 'translateX(-24px)' },
          '100%': { opacity: 1, transform: 'translateX(0)' },
        },
        'scale-in': {
          '0%': { opacity: 0, transform: 'scale(0.9)' },
          '100%': { opacity: 1, transform: 'scale(1)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'glass-gradient': 'linear-gradient(135deg, rgba(255,255,255,0.12), rgba(255,255,255,0))',
        'mesh-light': 'radial-gradient(at 40% 20%, rgba(128, 0, 32, 0.05) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(212, 175, 55, 0.06) 0px, transparent 50%)',
        'mesh-dark': 'radial-gradient(at 40% 20%, rgba(128, 0, 32, 0.16) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(212, 175, 55, 0.06) 0px, transparent 50%)',
      },
      transitionTimingFunction: {
        'bounce-in': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        'smooth-in': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      blur: {
        '4xl': '80px',
        '5xl': '120px',
      },
    },
  },
  plugins: [],
};
