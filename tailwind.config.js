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
          navy: '#001D34',
          'navy-deep': '#001222',
          'navy-card': '#082642',
          'navy-light': '#0c3559',
          teal: '#0095DA',
          cyan: '#00E3CC',
          charcoal: '#444340',
          silver: '#7F7E7B',
          sand: '#F4F7F9',
        },
        compass: {
          navy: '#001D34',
          'navy-deep': '#001222',
          'navy-card': '#082642',
          'navy-light': '#0c3559',
          teal: '#0095DA',
          cyan: '#00E3CC',
          charcoal: '#444340',
          silver: '#7F7E7B',
          sand: '#F4F7F9',
        }
      },
      fontFamily: {
        sans: ['var(--font-jakarta)', 'sans-serif'],
        serif: ['var(--font-serif)', 'serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'rock-gradient': 'linear-gradient(135deg, #001D34 0%, #001222 100%)',
        'compass-gradient': 'linear-gradient(135deg, #001D34 0%, #001222 100%)',
        'accent-gradient': 'linear-gradient(135deg, #0095DA 0%, #00E3CC 100%)',
      }
    },
  },
  plugins: [],
};
