/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#10233f',
          charcoal: '#25303d',
          slate: '#5c6876',
          cream: '#f4f2ee',
          mist: '#e7eaee',
          gold: '#b79a63',
          blue: '#8fa9c2',
          green: '#496557',
        },
      },
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
        serif: ['Cormorant Garamond', 'serif'],
      },
      boxShadow: {
        card: '0 28px 80px -36px rgba(16, 35, 63, 0.28)',
        soft: '0 18px 36px -24px rgba(37, 48, 61, 0.18)',
      },
      backgroundImage: {
        grain:
          'radial-gradient(circle at top, rgba(255,255,255,0.9), rgba(244,242,238,0.86) 44%, rgba(234,237,241,0.74) 100%)',
      },
    },
  },
  plugins: [],
}
