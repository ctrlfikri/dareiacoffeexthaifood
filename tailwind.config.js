/** @type {import('tailwindcss').Config} */
export default {
  content: ['./app/**/*.{js,vue,ts}', './nuxt.config.{js,ts}'],
  theme: {
    extend: {
      colors: {
        chili: { DEFAULT: '#D3202A', light: '#EE4B4B', dark: '#A8141D' }, // brand red
        wok: '#6E0B12',                                                   // deep wok red
        paper: '#FFFAF5',                                                 // warm modern white
        blush: '#FDEBE6',
        ink: '#2A0E10',
        leaf: { DEFAULT: '#3E7D3C', light: '#8CBF5F', dark: '#25531F' },  // curry-leaf green accent
        primary: '#D3202A', 'primary-light': '#EE4B4B', 'primary-dark': '#A8141D',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Sarabun', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        thai: ['"Noto Serif Thai"', 'Sarabun', 'serif'],
      },
      keyframes: {
        spinSlow: { to: { transform: 'rotate(360deg)' } },
        marquee: { to: { transform: 'translateX(-50%)' } },
        sway: { '0%,100%': { transform: 'rotate(var(--r,0deg)) translateY(0)' }, '50%': { transform: 'rotate(calc(var(--r,0deg) + 8deg)) translateY(-10px)' } },
        bob: { '0%,100%': { transform: 'translateY(0) rotate(var(--r,0deg))' }, '50%': { transform: 'translateY(-8px) rotate(var(--r,0deg))' } },
        steam: { '0%': { opacity: 0, transform: 'translateY(8px) scaleX(1)' }, '40%': { opacity: .7 }, '100%': { opacity: 0, transform: 'translateY(-26px) scaleX(1.4)' } },
      },
      animation: {
        'spin-slow': 'spinSlow 28s linear infinite',
        marquee: 'marquee 38s linear infinite',
        sway: 'sway 6s ease-in-out infinite',
        bob: 'bob 5s ease-in-out infinite',
        steam: 'steam 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
