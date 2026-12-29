#!/usr/bin/env node
import esbuild from "esbuild";

const isWatch = process.argv.includes("--watch");

const context = await esbuild.context({
  entryPoints: ["src/main.ts"],
  minify: !isWatch,
  bundle: true,
  format: "cjs",
  target: "es2024",
  sourcemap: isWatch ? "inline" : false,
  outfile: "main.js",
  external: ["obsidian", "@codemirror/*"],
  logLevel: "info",
});

if (isWatch) {
  await context.watch();
} else {
  await context.rebuild();
  await context.dispose();
}
