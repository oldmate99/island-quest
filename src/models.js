// Register a new model here, drop the .glb in public/models, then use its
// name in src/level.js. If the file is missing, a matching built-in shape is used.

function modelFile(name) {
  return `${import.meta.env.BASE_URL}models/${name}.glb`;
}

export const MODELS = {
  tree: {
    file: modelFile("tree"),
    fallback: "tree",
    license: "CC0 Kenney Nature Kit / built-in low-poly",
  },
  palm: {
    file: modelFile("palm"),
    fallback: "palm",
    license: "CC0 Kenney Nature Kit / built-in low-poly",
  },
  rock: {
    file: modelFile("rock"),
    fallback: "rock",
    license: "CC0 Kenney Nature Kit / built-in low-poly",
  },
  bush: {
    file: modelFile("bush"),
    fallback: "bush",
    license: "CC0 Kenney Nature Kit / built-in low-poly",
  },
  crystal: {
    file: modelFile("crystal"),
    fallback: "crystal",
    license: "built-in low-poly",
  },
  mushroom: {
    file: modelFile("mushroom"),
    fallback: "mushroom",
    license: "custom / AI-pipeline example",
  },
  totem: {
    file: modelFile("totem"),
    fallback: "totem",
    license: "custom / AI-pipeline example",
  },
  hero: {
    file: modelFile("hero"),
    fallback: "hero",
    license: "built-in animated explorer (swap for a CC0 character GLB)",
  },
  enemy: {
    file: modelFile("enemy"),
    fallback: "enemy",
    license: "built-in slime",
  },
};

export function getModel(name) {
  return MODELS[name] ?? { file: modelFile(name), fallback: name };
}
