export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f0f7f4",
          100: "#d8ece3",
          200: "#b0d9c8",
          300: "#7fbfa6",
          400: "#4f9f82",
          500: "#2f7f65",
          600: "#226551",
          700: "#1c5142",
          800: "#173f34",
          900: "#12312a",
        },
        sand: "#f7f4ee",
        ink: "#15201c",
      },
      fontFamily: {
        display: ["Fraunces", "Georgia", "serif"],
        body: ["Manrope", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 30px -12px rgba(21,32,28,0.18)",
      },
    },
  },
  plugins: [],
};
