/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // New Color Library - Earthy Wellness Palette
        coffee: {
          DEFAULT: '#6e553a', // Coffee Brown - Primary brand color
          50: '#f5f3f1',
          100: '#e8e2dc',
          200: '#d4c7bb',
          300: '#b8a08a',
          400: '#9d8765',
          500: '#6e553a', // Base
          600: '#5a462f',
          700: '#4a3c29',
          800: '#3f3323',
          900: '#362d1f',
        },
        beige: {
          DEFAULT: '#c4b59a', // Soft Beige - Background tone
          50: '#faf9f6',
          100: '#f3f0ea',
          200: '#e8e2d6',
          300: '#d9ceb8',
          400: '#c4b59a', // Base
          500: '#b5a488',
          600: '#a39175',
          700: '#8b7961',
          800: '#766753',
          900: '#635547',
        },
        sand: {
          DEFAULT: '#d7cdb8', // Warm Sand - Alternate background
          50: '#fbfaf7',
          100: '#f6f4ef',
          200: '#ede8de',
          300: '#e1d8c9',
          400: '#d7cdb8', // Base
          500: '#c7bca1',
          600: '#b5a88a',
          700: '#9d8f73',
          800: '#857a62',
          900: '#6e6552',
        },
        taupe: {
          DEFAULT: '#b4a78e', // Muted Taupe - Secondary elements
          50: '#f7f6f3',
          100: '#efede7',
          200: '#dfdbd1',
          300: '#cac2b3',
          400: '#b4a78e', // Base
          500: '#a3947d',
          600: '#91816c',
          700: '#7d6d5a',
          800: '#6b5d4e',
          900: '#5a4f42',
        },
        offwhite: {
          DEFAULT: '#f0ede6', // Off-White - Clean backgrounds
          50: '#fefefe',
          100: '#fdfcfa',
          200: '#faf8f3',
          300: '#f5f1e9',
          400: '#f0ede6', // Base
          500: '#e8e3da',
          600: '#ddd6cc',
          700: '#cfc6b8',
          800: '#bfb5a5',
          900: '#aca391',
        },
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        card: 'hsl(var(--card))',
        'card-foreground': 'hsl(var(--card-foreground))',
        popover: 'hsl(var(--popover))',
        'popover-foreground': 'hsl(var(--popover-foreground))',
        muted: 'hsl(var(--muted))',
        'muted-foreground': 'hsl(var(--muted-foreground))',
        destructive: 'hsl(var(--destructive))',
        'destructive-foreground': 'hsl(var(--destructive-foreground))',
        // Neutral colors
        neutral: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
          950: '#0a0a0a',
        },
        // Legacy colors (can be removed after migration)
        sage: {
          50: '#f6f7f6',
          100: '#e3e7e3',
          200: '#c7d2c7',
          300: '#a3b5a3',
          400: '#7a947a',
          500: '#5c7a5c',
          600: '#486148',
          700: '#3c4f3c',
          800: '#324032',
          900: '#2b352b',
        },
        cream: {
          50: '#fefdf8',
          100: '#fdf9f0',
          200: '#faf2e1',
          300: '#f5e8c8',
          400: '#eed9a3',
          500: '#e5c676',
          600: '#d4a853',
          700: '#b89245',
          800: '#94753c',
          900: '#7a6033',
        },
      },
      fontFamily: {
        'sans': ['Roboto', '"Helvetica Neue"', 'Helvetica', 'Arial', 'sans-serif'],
        'serif': ['Lustria', 'serif'],
        'display': ['Lustria', 'serif'],
        'body': ['Roboto', '"Helvetica Neue"', 'Helvetica', 'Arial', 'sans-serif'],
        'primary': ['Roboto', '"Helvetica Neue"', 'Helvetica', 'Arial', 'sans-serif'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
        '7xl': ['4.5rem', { lineHeight: '1' }],
        '8xl': ['6rem', { lineHeight: '1' }],
        '9xl': ['8rem', { lineHeight: '1' }],
        // Custom sizes for Noura Aesthetic Studio
        'h2': ['3.5rem', { lineHeight: '1.1' }], // ~56px
        'h3': ['3rem', { lineHeight: '1.2' }],   // ~48px
        'h4': ['2.125rem', { lineHeight: '1.3' }], // ~34px
        'h5': ['1.25rem', { lineHeight: '1.4' }],  // ~20px
        'h6': ['1.1875rem', { lineHeight: '1.4' }], // ~19px
        'body-lg': ['1.25rem', { lineHeight: '1.6' }], // ~20px for paragraphs
        'body': ['1rem', { lineHeight: '1.6' }],      // ~16px for general body
        'nav': ['1rem', { lineHeight: '1.5' }],        // ~16px for navigation
        'button': ['1.4375rem', { lineHeight: '1.5' }], // ~23px for buttons
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #6e553a 0%, #b4a78e 100%)',
        'gradient-secondary': 'linear-gradient(135deg, #c4b59a 0%, #d7cdb8 100%)',
        'gradient-accent': 'linear-gradient(135deg, #f0ede6 0%, #d7cdb8 50%, #c4b59a 100%)',
        'gradient-warm': 'linear-gradient(135deg, #d7cdb8 0%, #c4b59a 50%, #b4a78e 100%)',
        'gradient-subtle': 'linear-gradient(135deg, #f0ede6 0%, #ffffff 100%)',
        'gradient-coffee': 'linear-gradient(135deg, #6e553a 0%, #5a462f 100%)',
        'gradient-beige': 'linear-gradient(135deg, #c4b59a 0%, #b5a488 100%)',
        'gradient-sand': 'linear-gradient(135deg, #d7cdb8 0%, #c7bca1 100%)',
        'gradient-taupe': 'linear-gradient(135deg, #b4a78e 0%, #a3947d 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.5s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}