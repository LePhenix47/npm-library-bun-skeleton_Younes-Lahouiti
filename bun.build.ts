// ? Bundles the JS. Types come from `tsc -p tsconfig.build.json`, see the "build" script.

const result = await Bun.build({
  entrypoints: ["src/index.ts"],
  outdir: "dist",
  target: "browser",
  format: "esm",
  sourcemap: "external",
  // ? Dependencies stay imports: the app installs them once, instead of a copy inside this bundle.
  packages: "external",
});

if (!result.success) {
  console.error("❎ Build failed");
  for (const message of result.logs) console.error(message);
  process.exit(1);
}

console.log("✅ Build complete");
