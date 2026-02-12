/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        'dark': '#0f0f0f',
        'darker': '#0a0a0a',
        'gray-custom': '#1a1a1a',
        'accent': '#6366f1',
        'accent-light': '#818cf8',
        'accent-dark': '#4f46e5',
      },
    },
  },
  plugins: [],
}
