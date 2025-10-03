/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'main-bg': 'var(--main-bg-color)',
        'primary-text': 'var(--primary-text)',
        'secondary-text': 'var(--secondary-text)',
        accent: 'var(--accent)',
        dividers: 'var(--dividers)',
      },
    },
  },
  plugins: [],
}
