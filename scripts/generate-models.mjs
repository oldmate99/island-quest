import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { Document, NodeIO } from "@gltf-transform/core";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public", "models");

function addMesh(doc, buffer, name, positions, indices, color) {
  const pos = doc
    .createAccessor(`${name}-pos`)
    .setType("VEC3")
    .setArray(new Float32Array(positions))
    .setBuffer(buffer);
  const idx = doc
    .createAccessor(`${name}-idx`)
    .setType("SCALAR")
    .setArray(new Uint16Array(indices))
    .setBuffer(buffer);
  const material = doc
    .createMaterial(name)
    .setBaseColorFactor([...color, 1])
    .setMetallicFactor(0)
    .setRoughnessFactor(0.8);
  const prim = doc.createPrimitive().setAttribute("POSITION", pos).setIndices(idx).setMaterial(material);
  return doc.createMesh(name).addPrimitive(prim);
}

function box(cx, cy, cz, sx, sy, sz) {
  const hx = sx / 2;
  const hy = sy / 2;
  const hz = sz / 2;
  const p = [
    cx - hx, cy - hy, cz + hz,
    cx + hx, cy - hy, cz + hz,
    cx + hx, cy + hy, cz + hz,
    cx - hx, cy + hy, cz + hz,
    cx - hx, cy - hy, cz - hz,
    cx + hx, cy - hy, cz - hz,
    cx + hx, cy + hy, cz - hz,
    cx - hx, cy + hy, cz - hz,
  ];
  const i = [
    0, 1, 2, 0, 2, 3,
    1, 5, 6, 1, 6, 2,
    5, 4, 7, 5, 7, 6,
    4, 0, 3, 4, 3, 7,
    3, 2, 6, 3, 6, 7,
    4, 5, 1, 4, 1, 0,
  ];
  return { positions: p, indices: i };
}

function octahedron(s = 0.45) {
  const p = [0, s, 0, s, 0, 0, 0, 0, s, -s, 0, 0, 0, 0, -s, 0, -s, 0];
  const i = [0, 1, 2, 0, 2, 3, 0, 3, 4, 0, 4, 1, 5, 2, 1, 5, 3, 2, 5, 4, 3, 5, 1, 4];
  return { positions: p, indices: i };
}

async function writeModel(name, parts) {
  const doc = new Document();
  const buffer = doc.createBuffer();
  const scene = doc.createScene(name);
  const rootNode = doc.createNode(name);
  scene.addChild(rootNode);
  parts.forEach((part, index) => {
    const mesh = addMesh(doc, buffer, `${name}-${index}`, part.positions, part.indices, part.color);
    rootNode.addChild(doc.createNode(`${name}-${index}`).setMesh(mesh));
  });
  const io = new NodeIO();
  const path = join(outDir, `${name}.glb`);
  await io.write(path, doc);
  return path;
}

await mkdir(outDir, { recursive: true });

await writeModel("tree", [
  { ...box(0, 0.7, 0, 0.36, 1.4, 0.36), color: [0.42, 0.25, 0.14] },
  { ...box(0, 1.7, 0, 1.8, 1.2, 1.8), color: [0.18, 0.56, 0.27] },
  { ...box(0, 2.4, 0, 1.3, 0.9, 1.3), color: [0.12, 0.42, 0.2] },
]);
await writeModel("palm", [
  { ...box(0, 1.2, 0, 0.28, 2.4, 0.28), color: [0.54, 0.35, 0.2] },
  { ...box(0.6, 2.45, 0, 1.4, 0.1, 0.28), color: [0.18, 0.66, 0.35] },
  { ...box(-0.6, 2.45, 0, 1.4, 0.1, 0.28), color: [0.18, 0.66, 0.35] },
  { ...box(0, 2.45, 0.6, 0.28, 0.1, 1.4), color: [0.16, 0.58, 0.3] },
]);
await writeModel("rock", [
  { ...box(0, 0.35, 0, 0.9, 0.7, 0.8), color: [0.55, 0.51, 0.47] },
  { ...box(0.35, 0.22, 0.15, 0.5, 0.4, 0.45), color: [0.42, 0.39, 0.36] },
]);
await writeModel("bush", [
  { ...box(0, 0.35, 0, 0.7, 0.7, 0.7), color: [0.18, 0.56, 0.27] },
  { ...box(0.28, 0.28, 0.1, 0.45, 0.45, 0.45), color: [0.12, 0.42, 0.2] },
]);
await writeModel("crystal", [{ ...octahedron(0.45), color: [0.36, 0.88, 1] }]);
await writeModel("mushroom", [
  { ...box(0, 0.28, 0, 0.24, 0.5, 0.24), color: [0.95, 0.9, 0.78] },
  { ...box(0, 0.62, 0, 0.85, 0.28, 0.85), color: [0.89, 0.23, 0.23] },
]);
await writeModel("totem", [
  { ...box(0, 0.7, 0, 0.7, 1.4, 0.55), color: [0.79, 0.52, 0.24] },
  { ...box(0, 1.55, 0, 0.55, 0.45, 0.5), color: [0.54, 0.33, 0.14] },
]);
await writeModel("enemy", [{ ...box(0, 0.4, 0, 0.8, 0.8, 0.8), color: [0.48, 0.29, 1] }]);

await writeFile(
  join(outDir, "ATTRIBUTION.md"),
  `# Models

- \`tree.glb\`, \`palm.glb\`, \`rock.glb\`, \`bush.glb\` — low-poly stand-ins in the style of [Kenney Nature Kit](https://kenney.nl/assets/nature-kit) (CC0). Swap them for official Kenney GLBs anytime.
- \`mushroom.glb\`, \`totem.glb\` — custom pipeline examples. Replace these with Meshy / Tripo / Hunyuan3D exports to validate image-to-3D.
- \`crystal.glb\`, \`enemy.glb\` — built-in game shapes.

All generated files here are original geometry, not copies of Kenney meshes.
`,
);

console.log("Wrote baseline GLBs to public/models");
