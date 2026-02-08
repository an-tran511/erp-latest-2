import { defineConfig } from "vite";
import solidPlugin from "vite-plugin-solid";
import devtools from "solid-devtools/vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import solidSVG from "vite-solid-svg";

export default defineConfig({
  plugins: [
    devtools(),
    tsconfigPaths(),
    tanstackRouter({
      target: "solid",
      autoCodeSplitting: true,
    }),
    solidPlugin(),
    solidSVG(),
  ],
  css: {
    transformer: "lightningcss",
    lightningcss: {
      drafts: {
        customMedia: true,
        nesting: true,
      },
    },
  },
  server: {
    port: 3000,
  },
  build: {
    target: "esnext",
    cssMinify: "lightningcss",
  },
});
