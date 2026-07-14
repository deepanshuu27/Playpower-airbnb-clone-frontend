import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// During development, any request starting with /api is forwarded to the
// Express backend on port 4000, so the frontend can call /api/listing directly.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/api": "http://localhost:4000",
    },
  },
});
