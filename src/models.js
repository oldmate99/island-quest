// Register a new model here, drop the .glb in public/models, then use its
// name in src/level.js. If the file is missing, a matching built-in shape is used.

export const MODELS = {
  tree: {
    file: "/models/tree.glb",
    fallback: "tree",
    license: "CC0 Kenney Nature Kit / built-in low-poly",
  },
  palm: {
    file: "/models/palm.glb",
    fallback: "palm",
    license: "CC0 Kenney Nature Kit / built-in low-poly",
  },
  rock: {
    file: "/models/rock.glb",
    fallback: "rock",
    license: "CC0 Kenney Nature Kit / built-in low-poly",
  },
  bush: {
    file: "/models/bush.glb",
    fallback: "bush",
    license: "CC0 Kenney Nature Kit / built-in low-poly",
  },
  crystal: {
    file: "/models/crystal.glb",
    fallback: "crystal",
    license: "built-in low-poly",
  },
  mushroom: {
    file: "/models/mushroom.glb",
    fallback: "mushroom",
    license: "custom / AI-pipeline example",
  },
  totem: {
    file: "/models/totem.glb",
    fallback: "totem",
    license: "custom / AI-pipeline example",
  },
  hero: {
    file: "/models/hero.glb",
    fallback: "hero",
    license: "built-in animated explorer (swap for a CC0 character GLB)",
  },
  enemy: {
    file: "/models/enemy.glb",
    fallback: "enemy",
    license: "built-in slime",
  },
};

export function getModel(name) {
  return MODELS[name] ?? { file: `/models/${name}.glb`, fallback: name };
}
