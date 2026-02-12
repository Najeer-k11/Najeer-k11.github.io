/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        outfit: ["Outfit", "sans-serif"],
        sansation: ["Sansation", "sans-serif"],
        zendots: ["ZenDots", "sans-serif"],
      },
    },
  },
  plugins: [],
};
