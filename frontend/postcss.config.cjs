/**
 * PostCSS configuration for processing Tailwind CSS.
 * This keeps the CSS toolchain minimal: Tailwind for utilities and autoprefixer for browser compatibility.
 */

module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {}
  }
};

