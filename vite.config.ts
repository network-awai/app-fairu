import react from "@vitejs/plugin-react";
import { resolve } from "node:path";
import { defineConfig } from "vite";

// One bundle, no remote assets: the WebView loads only files shipped in the APK.
export default defineConfig({
  root: resolve(import.meta.dirname, "src"),
  base: "./",
  plugins: [react()],
  resolve: {
    alias: {
      "@app/osdk": resolve(import.meta.dirname, "osdk/sdk/index.ts"),
      "@awai/ui/react": resolve(import.meta.dirname, "vendor/awai-ui/react/index.js"),
    },
    // osdk/ has its own install; the app and the runtime must share one client.
    dedupe: ["@osdk/client", "@osdk/api", "@osdk/react", "@osdk/react-components", "react", "react-dom"],
  },
  build: {
    outDir: resolve(import.meta.dirname, "dist"),
    emptyOutDir: true,
    sourcemap: false,
    assetsInlineLimit: 0,
    cssCodeSplit: false,
    chunkSizeWarningLimit: 2000,
    rolldownOptions: {
      input: resolve(import.meta.dirname, "src/index.html"),
      output: {
        codeSplitting: false,
        entryFileNames: "app.js",
        assetFileNames: (info) => ((info.names?.[0] ?? info.name ?? "").endsWith(".css") ? "style.css" : "assets/[name]-[hash][extname]"),
      },
    },
  },
});
