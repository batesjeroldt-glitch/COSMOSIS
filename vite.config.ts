import path from "node:path";
import { defineConfig } from "vite";

const projectRoot = import.meta.dirname;
const clientRoot = path.resolve(projectRoot, "client");

export default defineConfig({
  root: clientRoot,
  publicDir: path.resolve(clientRoot, "public"),
  build: {
    outDir: path.resolve(projectRoot, "dist/public"),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        home: path.resolve(clientRoot, "index.html"),
        frames: path.resolve(clientRoot, "frames/index.html"),
      },
    },
  },
  server: {
    host: true,
    allowedHosts: [
      ".manuspre.computer",
      ".manus.computer",
      ".manus-asia.computer",
      ".manuscomputer.ai",
      ".manusvm.computer",
      "localhost",
      "127.0.0.1",
    ],
    fs: {
      strict: true,
      deny: [".env", ".env.*", "*.{crt,pem}", "**/.git/**", "**/.*", "**/.manus-logs/**"],
    },
  },
});
