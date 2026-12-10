import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const port = Number(process.env.HELIANT_PORT || 5173);
const apiTarget = process.env.HELIANT_API || "http://127.0.0.1:8000";

export default defineConfig({
  plugins: [react()],
  server: {
    host: "127.0.0.1",
    port,
    strictPort: true,
    hmr: {
      protocol: "ws",
      host: "127.0.0.1",
      port,
    },
    proxy: {
      "/api": {
        target: apiTarget,
        changeOrigin: true,
        ws: false,
      },
    },
  },
});
