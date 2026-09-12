import path from "path"
import { defineConfig } from "vite"

import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

import { tanstackRouter } from "@tanstack/router-plugin/vite"

import htmlTerserCompression from "vite-plugin-simple-html"

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    // Please make sure that '@tanstack/router-plugin' is passed before '@vitejs/plugin-react'
    tanstackRouter({
      target: "react",
      autoCodeSplitting: true,
    }),
    react(),
    tailwindcss(),
    htmlTerserCompression({ minify: true }),
  ],

  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },

  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.indexOf(".pnpm") > -1) {
            return id.split(".pnpm/")[1].split("/")[0]
          }

          if (id.indexOf("node_modules") > -1) {
            return id.split("node_modules/")[1].split("/")[0]
          }
        },
      },
    },
  },
})
