import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  base: "/",
  build: isSsrBuild ? { copyPublicDir: false, target: "node22" } : {},
}));
