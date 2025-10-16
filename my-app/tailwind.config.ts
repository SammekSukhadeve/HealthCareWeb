import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",    // if you use pages directory
    "./components/**/*.{js,ts,jsx,tsx}", // if you have components folder
    "./app/**/*.{js,ts,jsx,tsx}",      // if you use app directory (Next.js 13+)
    "./src/**/*.{js,ts,jsx,tsx}",      // for files under src directory
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;
