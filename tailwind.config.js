/** @type {import('tailwindcss').Config} */
import defaultTheme from "tailwindcss/defaultTheme";

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Bring back Tailwind v3 style color shades
        red: defaultTheme.colors.red,
        blue: defaultTheme.colors.blue,
        green: defaultTheme.colors.green,
        yellow: defaultTheme.colors.yellow,
        gray: defaultTheme.colors.gray,
        // You can add more if you need
      },
    },
  },
  plugins: [],
}
