import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig(({ command }) => ({
  plugins: [react()],

  /* Dev: assets at "/", Build: assets at "/static/" so Flask serves them */
  base: command === "build" ? "/static/" : "/",

  server: {
    port: 5173,
    proxy: {
      "/generate": "http://127.0.0.1:5000",
      "/generated_images": "http://127.0.0.1:5000",
    },
  },

  build: {
    outDir: path.resolve(__dirname, "..", "static"),
    emptyOutDir: true,
  },
}));
