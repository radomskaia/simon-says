import { fileURLToPath, URL } from "url";
import postcssImport from "postcss-import";
import { defineConfig } from "vite";
import autoprefixer from "autoprefixer";

export default defineConfig({
  base: "./",
  build: {
    sourcemap: true,
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL("./index.html", import.meta.url)),
      },
    },
    cssCodeSplit: false,
  },
  css: {
    postcss: {
      plugins: [postcssImport(), autoprefixer()],
    },
  },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
