/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(200, 80%, 50%)',
        accent: 'hsl(40, 90%, 55%)',
        bg: 'hsl(220, 15%, 95%)',
        surface: 'hsl(0, 0%, 100%)',
        textPrimary: 'hsl(210, 15%, 20%)',
        textSecondary: 'hsl(210, 15%, 40%)',
        border: 'hsl(210, 15%, 80%)',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '24px',
        'xxl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210, 15%, 20%, 0.1)',
        'modal': '0 8px 24px hsla(210, 15%, 20%, 0.12)',
      },
      animation: {
        'fast': '150ms cubic-bezier(0.22, 1, 0.36, 1)',
        'base': '250ms cubic-bezier(0.22, 1, 0.36, 1)',
        'slow': '400ms cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}