/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1ABC7B',   // asosiy yashil
          dark: '#17A66D',
          light: '#E8F7F0',
          50: '#F0FAF5'
        },
        dark: '#1A1A1A',
        gray: {
          text: '#6B7280',
          border: '#E5E7EB',
          bg: '#F9FAFB'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        card: '0 2px 8px rgba(0,0,0,0.04)',
        'card-hover': '0 8px 24px rgba(0,0,0,0.08)'
      }
    }
  },
  plugins: []
};
