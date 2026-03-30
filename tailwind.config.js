/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Syne'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
        body: ["'DM Sans'", "sans-serif"],
      },
      colors: {
        surface: {
          900: "#070B12",
          800: "#0D1320",
          700: "#121A2E",
          600: "#172035",
          500: "#1E2A42",
        },
        danger: {
          DEFAULT: "#FF2D55",
          dim: "#FF2D5522",
          glow: "#FF2D5544",
        },
        safe: {
          DEFAULT: "#00E5A0",
          dim: "#00E5A022",
          glow: "#00E5A044",
        },
        accent: {
          DEFAULT: "#4FC3F7",
          dim: "#4FC3F722",
        },
        warning: {
          DEFAULT: "#FFB800",
          dim: "#FFB80022",
        },
      },
      animation: {
        "pulse-danger": "pulse-danger 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "scan": "scan 3s linear infinite",
        "fade-in": "fadeIn 0.4s ease-out",
        "slide-up": "slideUp 0.4s ease-out",
        "ping-slow": "ping 2s cubic-bezier(0, 0, 0.2, 1) infinite",
      },
      keyframes: {
        "pulse-danger": {
          "0%, 100%": { opacity: 1, boxShadow: "0 0 20px #FF2D5544" },
          "50%": { opacity: 0.7, boxShadow: "0 0 40px #FF2D5599" },
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
        fadeIn: {
          from: { opacity: 0 },
          to: { opacity: 1 },
        },
        slideUp: {
          from: { opacity: 0, transform: "translateY(16px)" },
          to: { opacity: 1, transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
