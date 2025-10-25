/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'archivo': ['Archivo', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
        'mono': ['ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        bg: 'hsl(216, 17%, 5%)',
        text: 'hsl(0, 0%, 97%)',
        accent: 'hsl(73, 100%, 60%)',
        border: 'hsl(216, 10%, 15%)',
        danger: 'hsl(0, 84%, 60%)',
        primary: 'hsl(73, 100%, 60%)',
        success: 'hsl(142, 76%, 36%)',
        surface: 'hsl(216, 12%, 8%)',
        warning: 'hsl(38, 92%, 50%)',
        'text-muted': 'hsl(0, 0%, 65%)',
        'primary-dark': 'hsl(73, 100%, 45%)',
        'surface-hover': 'hsl(216, 12%, 12%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '12px',
        'sm': '8px',
        'xl': '24px',
        'full': '9999px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(216, 17%, 5%, 0.4)',
        'glow': '0 0 24px hsla(73, 100%, 60%, 0.3)',
        'card-hover': '0 8px 32px hsla(73, 100%, 60%, 0.15)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        'xxl': '48px',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 24px hsla(73, 100%, 60%, 0.3)' },
          '100%': { boxShadow: '0 0 36px hsla(73, 100%, 60%, 0.6)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
    },
  },
  plugins: [],
}