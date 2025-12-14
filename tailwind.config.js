// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    // SRC klasöründeki tüm .js, .jsx, .ts, .tsx dosyalarını tara
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // KRİTİK AYAR
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}