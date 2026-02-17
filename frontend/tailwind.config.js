/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        status: {
          todo: "rgb(148 163 184)",
          "in-progress": "rgb(245 158 11)",
          done: "rgb(34 197 94)",
        },
      },
    },
  },
  plugins: [],
};
