/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          '"Plus Jakarta Sans"',
          '"Inter"',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
      },
      colors: {
        brand: {
          coral: '#F98748',
          coralDark: '#EC6E2B',
          coralSoft: '#FFF2EA',
          peach: '#FBC29B',
          orchid: '#E860F0',
          orchidSoft: '#FDF0FE',
          ankle: '#38B6FF',
          ankleDark: '#199CE8',
          ankleSoft: '#EAF7FF',
          mint: '#38C96B',
          mintSoft: '#EAFBF0',
        },
        surface: {
          canvas: '#FAF9F7',
          sidebar: '#F9F8F6',
          card: '#FFFFFF',
          muted: '#F6F6F7',
          border: '#EFECE9',
        },
      },
      boxShadow: {
        shell: '0 24px 64px -16px rgba(24, 24, 27, 0.07), 0 4px 20px -4px rgba(249, 135, 72, 0.05)',
        card: '0 2px 14px -4px rgba(24, 24, 27, 0.04), 0 1px 3px 0 rgba(24, 24, 27, 0.02)',
        cardHover: '0 14px 32px -8px rgba(24, 24, 27, 0.08), 0 4px 12px -2px rgba(249, 135, 72, 0.06)',
        coralGlow: '0 8px 20px -4px rgba(249, 135, 72, 0.45)',
        ankleGlow: '0 8px 20px -4px rgba(56, 182, 255, 0.38)',
        navActive: '0 6px 20px -4px rgba(249, 135, 72, 0.16), 0 2px 6px -1px rgba(232, 96, 240, 0.08)',
        floatTip: '0 14px 30px -6px rgba(24, 24, 27, 0.12), 0 2px 8px -2px rgba(24, 24, 27, 0.05)',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.65' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        shimmer: 'shimmer 1.6s linear infinite',
        pulseSoft: 'pulseSoft 2.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
