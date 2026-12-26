/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './lib/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      /* Palette from the approved design (Dec 2026). The token NAMES are
         unchanged, so every page picked up the new colours without being
         edited — only these values moved. The design calls them ink, ink2,
         ivory, gold and muted; the mapping is noted on each line. */
      colors: {
        obsidian: '#090C11',            /* design: --ink    */
        'obsidian-elevated': '#13171E', /* design: --ink2   */
        'obsidian-card': '#151C26',     /* design: card bg  */
        'obsidian-border': '#1E242E',
        champagne: '#C9A657',           /* design: --gold   */
        'champagne-hover': '#D8B76A',
        /* the same gold, darkened to stay readable on the cream sections;
           #C9A657 on #F6F3EC is 2.1:1, which fails WCAG AA */
        'champagne-ink': '#836C39',
        ivory: '#F6F3EC',               /* design: --ivory  */
        'ivory-muted': '#9EA6AD',       /* design: --muted  */
        pearl: '#F6F3EC',
        'pearl-card': '#FCFBF7',
        'pearl-border': '#E0DBD1',
        charcoal: '#1A1C21',
        'charcoal-muted': '#616366',
        'emerald-status': '#10B981',
        /* The supplied design used a blue here for the booking dock. It was
           the only blue on the site and it fought the champagne everywhere
           else, so the dock now uses champagne like every other call to
           action. The token stays for anything that needs a cool accent. */
        accent: '#1D7BBB',
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        sans: ['var(--font-sans)', 'sans-serif'],
      },
    },
  },
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/container-queries')],
};
