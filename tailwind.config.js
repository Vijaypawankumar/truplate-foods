/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FBF6EC',
          100: '#F7F0E2',
          200: '#F1E8D4',
        },
        forest: {
          DEFAULT: '#0F3D2E',
          50: '#E6EEEA',
          100: '#C3D5CC',
          400: '#2A6B53',
          500: '#1E5641',
          600: '#0F3D2E',
          700: '#0A2E22',
          800: '#062018',
        },
        accent: {
          DEFAULT: '#D97A2C',
          light: '#E89456',
        },
        gold: {
          DEFAULT: '#C99A56',
          light: '#E2B97A',
        },
        ink: {
          DEFAULT: '#1A1F1B',
          soft: '#3D4842',
          muted: '#6B7670',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        '8xl': '1440px',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
    },
  },
  plugins: [],
};
