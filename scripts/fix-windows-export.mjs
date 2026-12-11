/**
 * Fixes a Next.js bug in static export on Windows.
 *
 * On Windows, Next writes the prefetch files like this:
 *   out/about/__next.about/__PAGE__.txt
 * while the browser requests:
 *   out/about/__next.about.__PAGE__.txt
 *
 * The cause: the path uses `\` instead of `/` while the file name is built.
 * This script moves the files to the correct name. It changes nothing on Linux/Mac
 * (the build there is already correct), so it's safe to run anywhere.
 */
import { readdir, rename, rm, stat } from "node:fs/promises";
import path from "node:path";

const outDir = path.resolve("out");

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith("__next.")) {
      await flatten(full, dir, entry.name);
      await rm(full, { recursive: true, force: true });
    } else {
      await walk(full);
    }
  }
}

/** Moves every file under `nestedDir` into `targetDir`, joining the path parts with a dot. */
async function flatten(nestedDir, targetDir, prefix) {
  for (const entry of await readdir(nestedDir, { withFileTypes: true })) {
    const full = path.join(nestedDir, entry.name);
    const name = `${prefix}.${entry.name}`;
    if (entry.isDirectory()) {
      await flatten(full, targetDir, name);
    } else {
      await rename(full, path.join(targetDir, name));
    }
  }
}

try {
  await stat(outDir);
} catch {
  process.exit(0);
}
await walk(outDir);
console.log("✓ static export prefetch files fixed");
