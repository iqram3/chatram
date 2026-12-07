import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        // Split vendor code into separate chunks so the main bundle is smaller
        manualChunks(id) {
          if (
            ["react", "react-dom"].some((pkg) =>
              id.includes(`/node_modules/${pkg}/`),
            )
          ) {
            return "react";
          }
          if (
            ["react-markdown", "remark-gfm"].some((pkg) =>
              id.includes(`/node_modules/${pkg}/`),
            )
          ) {
            return "markdown";
          }
          if (id.includes("/node_modules/react-syntax-highlighter/")) {
            return "syntax";
          }
        },
      },
    },
    chunkSizeWarningLimit: 1000,
  },
});
