import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx,mdx}',
    './components/**/*.{ts,tsx}',
    './content/**/*.{md,mdx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#050607',
          900: '#050607',
          800: '#0D0F10',
          700: '#151719',
          600: '#202326',
        },
        bone: '#FFFFFF', // primary text
        mute: {
          DEFAULT: '#85888D',
          light: '#A7AAB1',
          dark: '#575B61',
        },
        // The signature "second line" outline-grey heading colour
        ghost: '#343A40',
        hairline: 'rgba(218,226,235,0.12)',
        orange: {
          DEFAULT: '#F0642B',
          500: '#F0642B',
          600: '#D94B17',
        },
        lime: {
          DEFAULT: '#BFF21F',
          500: '#BFF21F',
        },
      },
      fontFamily: {
        display: ['var(--font-poppins)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Dramatic Sawad scale (clamped for responsiveness)
        'display-xl': ['clamp(3.25rem, 9vw, 6.875rem)', { lineHeight: '0.95', letterSpacing: '-0.02em', fontWeight: '700' }],
        'display-lg': ['clamp(2.75rem, 7.5vw, 5.625rem)', { lineHeight: '0.95', letterSpacing: '-0.02em', fontWeight: '700' }],
        'stat': ['clamp(2.5rem, 5vw, 4.375rem)', { lineHeight: '1', letterSpacing: '-0.01em', fontWeight: '600' }],
      },
      maxWidth: {
        shell: '1200px',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.9s cubic-bezier(0.16,1,0.3,1) both',
      },
    },
  },
  plugins: [],
};

export default config;
