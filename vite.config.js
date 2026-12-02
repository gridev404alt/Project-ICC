import path from "path";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import laravel from "laravel-vite-plugin";
import i18n from "laravel-react-i18n/vite";

export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
    laravel({
      input: ["resources/css/app.css", "resources/js/app.js"],
      refresh: true,
    }),
    i18n(),
  ],
  resolve: {
    alias: {
      "@Components": path.resolve(import.meta.dirname, "./resources/js/Components"),
      "@Constants": path.resolve(import.meta.dirname, "./resources/js/Constants"),
      "@Layouts": path.resolve(import.meta.dirname, "./resources/js/Layouts"),
      "@Lib": path.resolve(import.meta.dirname, "./resources/js/Lib"),
      "@": path.resolve(import.meta.dirname, "./resources/js/Pages"),
    },
    dedupe: ["react", "react-dom"],
  },
});
