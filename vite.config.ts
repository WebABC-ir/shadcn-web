import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  base: process.env.PAGES_BASE ?? "/",
  plugins: [tailwindcss()],
  build: {
    chunkSizeWarningLimit: 900,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: "ui-sdk-core", test: /node_modules\/@ui-sdk\/core/ },
            { name: "ui-sdk-web", test: /node_modules\/@ui-sdk\/web/ },
          ],
        },
      },
    },
  },
});
