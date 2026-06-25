import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base: "" keeps asset paths relative, which Capacitor's WKWebView needs on iOS.
export default defineConfig({
  base: "",
  plugins: [react()],
  build: {
    outDir: "dist",
  },
});
