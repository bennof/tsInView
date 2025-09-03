import { defineConfig } from "vite";
import preact from "@preact/preset-vite";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "node:path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [preact(), tailwindcss()],
  build: {
    outDir: "dist",
    rollupOptions: {
      input: {
        deck: resolve(__dirname, "src/islands/inview.entry.tsx"),
      },
      output: {
        entryFileNames: "islands/[name].js",
        chunkFileNames: "shared/[name].js",
        assetFileNames: "assets/[name][extname]",
        manualChunks(id) {
          if (id.includes("preact") || id.includes("/shared/")) return "common";
        },
      },
    },
  },
});
