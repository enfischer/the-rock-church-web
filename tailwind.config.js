/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        rock: {
          navy: '#3E3228',
          'navy-deep': '#2C221B',
          'navy-card': '#4D3F33',
          'navy-light': '#635243',
          teal: '#C47A1E',
          cyan: '#E8B05C',
          charcoal: '#4A3F35',
          silver: '#8A7D6F',
          sand: '#F8F4EA',
        },
        compass: {
          navy: '#3E3228',
          'navy-deep': '#2C221B',
          'navy-card': '#4D3F33',
          'navy-light': '#635243',
          teal: '#C47A1E',
          cyan: '#E8B05C',
          charcoal: '#4A3F35',
          silver: '#8A7D6F',
          sand: '#F8F4EA',
        }
      },
      fontFamily: {
        sans: ['var(--font-jakarta)', 'sans-serif'],
        serif: ['var(--font-serif)', 'serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'rock-gradient': 'linear-gradient(135deg, #3E3228 0%, #2C221B 100%)',
        'compass-gradient': 'linear-gradient(135deg, #3E3228 0%, #2C221B 100%)',
        'accent-gradient': 'linear-gradient(135deg, #C47A1E 0%, #E8B05C 100%)',
      }
    },
  },
  plugins: [],
};
