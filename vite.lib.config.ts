import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import dts from "vite-plugin-dts";

const externalPackages = [
  "@emotion/react",
  "@emotion/styled",
  "@fortawesome/fontawesome-svg-core",
  "@fortawesome/free-solid-svg-icons",
  "@fortawesome/react-fontawesome",
  "@mui/material",
  "bootstrap",
  "lodash.debounce",
  "react",
  "react-bootstrap",
  "react-dom",
  "styled-components",
  "zustand",
];

export default defineConfig({
  plugins: [
    react(),
    dts({
      entryRoot: resolve(process.cwd(), "src"),
      outDir: "dist",
      insertTypesEntry: false,
    }),
  ],
  build: {
    lib: {
      entry: {
        index: resolve(process.cwd(), "src/index.ts"),
        "option-utils": resolve(process.cwd(), "src/option-utils.ts"),
      },
      formats: ["es"],
      fileName: (_format, entryName) => `${entryName}.js`,
      cssFileName: "style",
    },
    rollupOptions: {
      external: (id) =>
        externalPackages.some(
          (packageName) => id === packageName || id.startsWith(`${packageName}/`)
        ),
    },
  },
});
