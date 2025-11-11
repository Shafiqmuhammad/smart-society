import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        's-dark-blue': '#0d1b2a',
        's-blue': '#1b263b',
        's-light-blue': '#415a77',
        's-text-gray': '#778da9',
        's-light-gray': '#e0e1dd',
        's-teal': '#2a9d8f',
        's-green': '#22c55e',
      },
    },
  },
  plugins: [],
};

export default config;
