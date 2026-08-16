// Island Quest — the whole island lives in this list.
// Add a line, save, and a new thing appears in the world.

export const island = {
  radius: 22,
  height: 2.4,
};

export const props = [
  { model: "tree", position: [7, 0, -9], scale: 1.3 },
  { model: "tree", position: [10, 0, -4], scale: 1.05 },
  { model: "tree", position: [12, 0, 3], scale: 1.2 },
  { model: "tree", position: [-8, 0, -7], scale: 1.4 },
  { model: "tree", position: [-11, 0, 1], scale: 1.1 },
  { model: "tree", position: [-6, 0, 8], scale: 0.95 },
  { model: "tree", position: [4, 0, 12], scale: 1.15 },
  { model: "palm", position: [16, 0, 8], scale: 1.2 },
  { model: "palm", position: [17.5, 0, 4], scale: 1 },
  { model: "palm", position: [-16, 0, -3], scale: 1.15 },
  { model: "rock", position: [-3, 0, 6], scale: 1.1 },
  { model: "rock", position: [5, 0, -14], scale: 1.4 },
  { model: "rock", position: [-13, 0, 6], scale: 0.9 },
  { model: "rock", position: [14, 0, -8], scale: 1.2 },
  { model: "bush", position: [2, 0, 7], scale: 1 },
  { model: "bush", position: [-4, 0, -5], scale: 1.2 },
  { model: "bush", position: [9, 0, 7], scale: 0.85 },
  { model: "mushroom", position: [-2, 0, -3], scale: 1.3 },
  { model: "mushroom", position: [3.5, 0, -7], scale: 0.9 },
  { model: "totem", position: [-9, 0, -12], scale: 1 },
];

export const crystals = [
  { id: "c1", position: [4, 1.15, -3] },
  { id: "c2", position: [-5, 1.15, 4] },
  { id: "c3", position: [11, 1.15, -1] },
  { id: "c4", position: [-12, 1.15, -2] },
  { id: "c5", position: [1, 1.15, -12] },
  { id: "c6", position: [8, 1.15, 10] },
  { id: "c7", position: [-7, 1.15, 12] },
  { id: "c8", position: [16, 3.4, 0] },
];

export const enemies = [
  { id: "slime-a", from: [-8, 0.55, 2], to: [-1, 0.55, 2] },
  { id: "slime-b", from: [6, 0.55, -6], to: [6, 0.55, 2] },
  { id: "slime-c", from: [-4, 0.55, -10], to: [2, 0.55, -14] },
];

export const platforms = [
  {
    id: "bridge",
    from: [12, 2.4, 0],
    to: [16.5, 2.4, 0],
    size: [2.6, 0.28, 2.2],
  },
];

export const goal = {
  position: [0, 0, -17],
};
