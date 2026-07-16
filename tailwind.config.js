/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        carbon: {
          950: "#0A0C10",
          900: "#12151B",
          800: "#1B1F27",
          700: "#262B35",
          600: "#3A4150",
        },
        mist: {
          100: "#F2F4F7",
          300: "#C7CCD6",
          500: "#9AA1AC",
        },
        circuit: {
          300: "#A6B7FF",
          400: "#7C93FF",
          500: "#4C6FFF",
          600: "#3752D6",
        },
        vitality: {
          300: "#9FF0DC",
          400: "#6EE7C7",
          500: "#22D3A6",
          600: "#189E7D",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      backgroundImage: {
        "duality-gradient": "linear-gradient(90deg, #4C6FFF 0%, #22D3A6 100%)",
        "mesh-hero":
          "radial-gradient(60% 60% at 20% 20%, rgba(76,111,255,0.22) 0%, rgba(76,111,255,0) 60%), radial-gradient(55% 55% at 85% 30%, rgba(34,211,166,0.18) 0%, rgba(34,211,166,0) 60%)",
      },
      boxShadow: {
        glow: "0 0 40px rgba(76,111,255,0.15)",
        card: "0 8px 30px rgba(0,0,0,0.35)",
      },
    },
  },
  plugins: [],
};
