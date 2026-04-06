/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#C1121F',
        'primary-dark': '#8B0000',
        navy: '#0A1628',
        'navy-mid': '#0D1F3C',
        'navy-light': '#1a3a5c',
        accent: '#457B9D',
        'accent-light': '#A8DADC',
        'bg-page': '#F0F4F8',
        'bg-card': '#FFFFFF',
        'bg-input': '#F8FAFC',
        border: '#E2E8F0',
        'text-primary': '#0A1628',
        'text-secondary': '#64748B',
        'text-muted': '#94A3B8',
        'risk-low': '#2ecc71',
        'risk-medium': '#F1C40F',
        'risk-high': '#C1121F',
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        card: '14px',
      },
    },
  },
  plugins: [],
}

