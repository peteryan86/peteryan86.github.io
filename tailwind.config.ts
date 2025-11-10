import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'pure-black': '#000000',
        'sharp-white': '#FFFFFF',
        'cold-teal': '#9EE7FF',
        'teal-glow': 'rgba(158, 231, 255, 0.15)',
        'vignette': 'rgba(0, 0, 0, 0.7)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Inter', 'sans-serif'],
      },
      spacing: {
        'section': 'clamp(4rem, 8vw, 8rem)',
      },
      borderRadius: {
        'sharp': '2px',
        'card': '4px',
      },
      boxShadow: {
        'neon': '0 0 20px rgba(158, 231, 255, 0.4), 0 0 40px rgba(158, 231, 255, 0.2)',
        'vignette': 'inset 0 0 200px 100px rgba(0, 0, 0, 0.8)',
      },
      keyframes: {
        'grain': {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '10%': { transform: 'translate(-5%, -10%)' },
          '20%': { transform: 'translate(-15%, 5%)' },
          '30%': { transform: 'translate(7%, -25%)' },
          '40%': { transform: 'translate(-5%, 25%)' },
          '50%': { transform: 'translate(-15%, 10%)' },
          '60%': { transform: 'translate(15%, 0%)' },
          '70%': { transform: 'translate(0%, 15%)' },
          '80%': { transform: 'translate(3%, 35%)' },
          '90%': { transform: 'translate(-10%, 10%)' },
        },
      },
      animation: {
        'grain': 'grain 8s steps(10) infinite',
      },
    },
  },
  plugins: [],
}
export default config
