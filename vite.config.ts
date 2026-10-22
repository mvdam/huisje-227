import { readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  base: process.env.VITE_BASE_PATH || "/",
  plugins: [
    react(),
    {
      name: "photo-directory",
      resolveId(id) {
        if (id === "virtual:photo-files") return "\0virtual:photo-files";
      },
      load(id) {
        if (id !== "\0virtual:photo-files") return;
        const directory = fileURLToPath(new URL("./public/images/slider/", import.meta.url));
        const files = readdirSync(directory, { withFileTypes: true })
          .filter((entry) => entry.isFile() && /\.(jpe?g|png|webp|avif)$/i.test(entry.name))
          .map((entry) => entry.name)
          .sort((a, b) => a.localeCompare(b, "nl", { numeric: true }));
        return `export default ${JSON.stringify(files)}`;
      },
    },
  ],
  test: {
    include: ["src/**/*.test.{ts,tsx}"],
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/setupTests.ts",
    css: false,
  },
});
