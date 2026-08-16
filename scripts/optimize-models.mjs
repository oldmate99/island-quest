import { readdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { NodeIO } from "@gltf-transform/core";
import { dedup, flatten, join as joinNodes, prune, weld } from "@gltf-transform/functions";

const modelsDir = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "models");
const files = (await readdir(modelsDir)).filter((name) => name.endsWith(".glb"));

if (files.length === 0) {
  console.log("No GLB files in public/models");
  process.exit(0);
}

const io = new NodeIO();

for (const file of files) {
  const path = join(modelsDir, file);
  const doc = await io.read(path);
  await doc.transform(dedup(), flatten(), joinNodes(), weld(), prune());
  await io.write(path, doc);
  console.log(`optimized ${file}`);
}

console.log(`Optimized ${files.length} models`);
