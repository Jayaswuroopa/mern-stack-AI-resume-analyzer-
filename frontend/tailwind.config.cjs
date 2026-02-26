/**
 * Tailwind CSS configuration for the frontend.
 * Centralizing Tailwind setup here lets us define theme tokens and content paths in one place.
 */

module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#2563eb",
          dark: "#1d4ed8"
        }
      }
    }
  },
  plugins: []
};

