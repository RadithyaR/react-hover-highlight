import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],

  build: {
    lib: {
      entry: "src/index.js",
      name: "HoverHighlight",
      fileName: "react-hover-highlight",
    },

    rollupOptions: {
      external: ["react"],
    },
  },
});
