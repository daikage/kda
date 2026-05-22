/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        espresso: '#1A0F0A',
        cream: '#FDFBF7',
        apricot: '#FF6B4A',
        cocoaGold: '#C27C42',
        toastedCream: '#D5BFA8',
        // NEW: dark green tones
        pine: '#0F3D31',
        sage: '#2E6F64',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'ui-serif', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
