/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './lib/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#0C0E12',
        'obsidian-elevated': '#141820',
        'obsidian-card': '#1A1F29',
        'obsidian-border': '#272D3B',
        champagne: '#D4AF37',
        'champagne-hover': '#E5C358',
        ivory: '#F5F3EE',
        'ivory-muted': '#A8ADB8',
        pearl: '#F8F7F4',
        'pearl-card': '#FFFFFF',
        'pearl-border': '#E4E1D8',
        charcoal: '#12151C',
        'charcoal-muted': '#525866',
        'emerald-status': '#10B981',
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        sans: ['var(--font-sans)', 'sans-serif'],
      },
    },
  },
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/container-queries')],
};
