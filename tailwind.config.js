/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'display': ['"Playfair Display"', 'Georgia', 'serif'],
        'body': ['"Plus Jakarta Sans"', 'sans-serif'],
        'mono': ['"Space Mono"', 'monospace'],
        'korean': ['"Noto Sans KR"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}