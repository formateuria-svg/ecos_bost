export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        // Warm ecological green palette
        forest: {
          50: "#f2f7f2",
          100: "#dfeddf",
          200: "#bfdabf",
          300: "#93bf93",
          400: "#5f9d63",
          500: "#3a7d44",
          600: "#2f6b3f",
          700: "#265534",
          800: "#20442c",
          900: "#1a3826",
        },
        lime: {
          50: "#f6faec",
          100: "#e9f3cf",
          200: "#d5e8a5",
          300: "#bcd873",
          400: "#a3c644",
          500: "#88ab33",
          600: "#6b8926",
        },
        sand: {
          50: "#faf8f2",
          100: "#f4f0e5",
          200: "#e9e1cd",
          300: "#dccdad",
        },
        amber: {
          warm: "#d98324",
        },
        ink: {
          DEFAULT: "#1f2a24",
          soft: "#48544d",
          faint: "#7b857f",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Fraunces", "Georgia", "serif"],
      },
      fontWeight: {
        "400": "400",
        "500": "500",
        "600": "600",
        "700": "700",
      },
      boxShadow: {
        soft: "0 4px 24px -6px rgba(31,42,36,0.12)",
        card: "0 1px 3px rgba(31,42,36,0.06), 0 8px 24px -12px rgba(31,42,36,0.14)",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
      },
    },
  },
  plugins: [],
};
