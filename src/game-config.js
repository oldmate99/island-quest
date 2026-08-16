// Island Quest — tweak these numbers, save, and the game updates.
// You can also press T in the game to drag sliders live.

export const PLAYER = {
  runSpeed: 5, // how fast you run. try 12 for zoomy, 2 for slow motion
  walkSpeed: 2.5, // walking speed when you are not holding Shift
  jumpStrength: 6, // how high you jump. 8 is very high!
  maxJumps: 2, // 2 means you can double-jump. try 3 :)
  capsuleRadius: 0.35, // width of the invisible player collider
  capsuleHalfHeight: 0.4, // half the height of the player collider
};

export const WORLD = {
  gravity: -9.81, // make this -2 to feel like you are on the moon
  crystalsToWin: 8, // how many crystals you need before the portal opens
  fallY: -14, // if you fall below this, you respawn
  spawn: [0, 3.2, 10], // where you start: [x, y, z]
};

export const CAMERA = {
  distance: 8, // how far the camera sits behind you
  height: 3.2, // how high the camera sits
  lookHeight: 1.1, // the point on the player the camera looks at
  rotateSpeed: 0.005, // mouse-drag look speed
};

export const ENEMY = {
  speed: 1.6, // how fast slimes patrol. try 4 for chaos
};

export const KEYS = {
  toggleTune: "KeyT", // press T to show or hide the live sliders
  restart: "KeyR", // press R to restart the game
};
