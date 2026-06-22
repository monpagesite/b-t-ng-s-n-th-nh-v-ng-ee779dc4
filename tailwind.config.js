/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1A2B4A',
        secondary: '#F8F9FA',
        accent: '#D4AF37',
        surface: '#F1F3F5',
        text: '#1F2937',
        muted: '#6B7280',
        border: '#E5E7EB',
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['DM Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
