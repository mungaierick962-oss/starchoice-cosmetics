/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: "#fdfbf7",
          100: "#faf4ea",
          200: "#f4e9d8",
        },
        blush: {
          50: "#fdf5f3",
          100: "#fbe8e3",
          200: "#f5d1c8",
          300: "#ecb0a2",
          400: "#df8a76",
          500: "#cc6a54",
          600: "#b3503d",
        },
        sage: {
          50: "#f3f6f1",
          100: "#e6ede1",
          200: "#cddbc6",
          300: "#a9bf9f",
          400: "#84a177",
          500: "#68815f",
          600: "#526849",
        },
        charcoal: {
          50: "#f6f6f5",
          100: "#e7e6e3",
          200: "#cfccc7",
          400: "#8a867f",
          500: "#6b675f",
          700: "#3c3a36",
          800: "#2b2926",
          900: "#1c1b19",
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "ui-serif", "Georgia", "serif"],
        sans: ['"Inter"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        wide2: "0.14em",
      },
      boxShadow: {
        card: "0 1px 2px rgba(28,27,25,0.04), 0 8px 24px -12px rgba(28,27,25,0.10)",
        soft: "0 12px 40px -16px rgba(28,27,25,0.18)",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
        "fade-in": "fade-in 0.5s ease-out both",
      },
    },
  },
  plugins: [],
};
