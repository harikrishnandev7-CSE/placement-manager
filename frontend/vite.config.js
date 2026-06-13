// ============================================
// vite.config.js - Vite Configuration
// Tells Vite how to build and serve our React app
// ============================================

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react"; // Plugin that enables JSX in Vite

export default defineConfig({
  // plugins: add-ons that extend Vite's functionality
  // The react plugin enables us to write JSX (.jsx files)
  plugins: [react()],

  server: {
    port: 5173, // Frontend runs on port 5173 (default for Vite)
  },
});
