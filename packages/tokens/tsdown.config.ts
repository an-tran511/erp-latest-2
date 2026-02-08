import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/types.ts"],
  outDir: "dist",
  format: ["esm"],
  dts: true,
  clean: true,
});
