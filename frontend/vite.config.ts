/**
 * Vite configuration for the React frontend.
 * Using Vite keeps the dev server fast and the build pipeline simple and modern.
 */

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

// Export the Vite configuration so the CLI can start the dev server and build the app.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173
  }
});

