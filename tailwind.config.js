/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cream':        '#F5F0E8',
        'surface':      '#FAFAF6',
        'card':         '#FDFDFC',
        'border-light': '#EEE9DF',
        'border-soft':  '#DDD8CC',
        'earth':        '#2D3A1E',
        'earth-light':  '#3E5028',
        'green-fresh':  '#4A7C45',
        'wheat':        '#C8A96E',
        'wheat-light':  '#E4C98A',
        'amber-shelf':  '#D97706',
        'rust':         '#B85C38',
        'rust-light':   '#D4734E',
        'red-critical': '#B91C1C',
        'charcoal':     '#1C1C1C',
        'text-muted':   '#6B6B5E',
      },
      fontFamily: {
        serif: ['"DM Serif Display"', 'serif'],
        sans:  ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono:  ['"DM Mono"', 'monospace'],
      },
      animation: {
        'slide-up': 'slide-up 0.22s cubic-bezier(0.16,1,0.3,1) both',
        'fade-in':  'fade-in 0.2s ease both',
      },
    },
  },
  plugins: [],
}
