import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Rutas relativas — funciona tanto en local como en GitHub Pages bajo /repo-name/
  base: "./",
  server: { port: 5173, open: true },
});
