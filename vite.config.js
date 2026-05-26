import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages deploys at https://<user>.github.io/kzg-option-house/
// so we use a relative base. "./" also works for local file:// previews.
export default defineConfig({
  plugins: [react()],
  base: "./",
  build: {
    target: "es2020",
    sourcemap: false,
    chunkSizeWarningLimit: 4096, // symbol_series.json is ~4 MB
  },
  server: {
    port: 5173,
    strictPort: false,
    host: "127.0.0.1",
  },
});
