/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        canvas: {
          DEFAULT: "#FAFAF8",
          subtle: "#F4F4F0",
          pure: "#FFFFFF",
          muted: "#EBEBE6",
        },
        charcoal: {
          DEFAULT: "#141416",
          surface: "#1C1C1F",
          card: "#222226",
          border: "rgba(255, 255, 255, 0.1)",
        },
        brand: {
          orange: {
            DEFAULT: "#E1602A",
            hover: "#D0521D",
            dark: "#B84210",
            light: "#F77B47",
            subtle: "rgba(225, 96, 42, 0.08)",
            glow: "rgba(225, 96, 42, 0.25)",
          },
          teal: {
            DEFAULT: "#0D9488",
            hover: "#0F766E",
            subtle: "rgba(13, 148, 136, 0.08)",
          },
          dark: "#111111",
          muted: "#71717A",
        },
        border: {
          light: "rgba(0, 0, 0, 0.08)",
          subtle: "rgba(0, 0, 0, 0.04)",
          dark: "rgba(255, 255, 255, 0.1)",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        sans: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      borderRadius: {
        lg: "0.75rem",
        md: "0.5rem",
        sm: "0.375rem",
        xl: "1rem",
        "2xl": "1.25rem",
        "3xl": "1.5rem",
      },
      boxShadow: {
        card: "0 1px 3px rgba(0,0,0,0.04), 0 4px 12px rgba(0,0,0,0.03)",
        "card-hover": "0 8px 30px rgba(0,0,0,0.08)",
        orange: "0 4px 20px rgba(225, 96, 42, 0.25)",
        dark: "0 20px 40px -15px rgba(0,0,0,0.5)",
      },
    },
  },
  plugins: [],
};
