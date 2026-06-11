import { defineConfig } from "tsup";

export default defineConfig({
  entry: {
    index: "src/index.ts",
    python: "src/languages/python.ts",
    ruby: "src/languages/ruby.ts",
    php: "src/languages/php.ts",
    go: "src/languages/go.ts",
    c: "src/languages/c.ts",
  },
  format: ["cjs", "esm"],
  dts: true,
  sourcemap: true,
  clean: true,
  treeshake: true,
  minify: false,
  target: "es2020",
});
