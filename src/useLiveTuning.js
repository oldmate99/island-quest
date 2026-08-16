import { useControls } from "leva";
import { PLAYER, WORLD, CAMERA } from "./game-config.js";

export function useLiveTuning() {
  const player = useControls("Player", {
    runSpeed: { value: PLAYER.runSpeed, min: 1, max: 16, step: 0.5 },
    walkSpeed: { value: PLAYER.walkSpeed, min: 0.5, max: 8, step: 0.25 },
    jumpStrength: { value: PLAYER.jumpStrength, min: 1, max: 16, step: 0.25 },
    maxJumps: { value: PLAYER.maxJumps, min: 1, max: 5, step: 1 },
  });

  const world = useControls("World", {
    gravity: { value: WORLD.gravity, min: -20, max: -0.4, step: 0.1 },
  });

  const camera = useControls("Camera", {
    distance: { value: CAMERA.distance, min: 4, max: 16, step: 0.25 },
    height: { value: CAMERA.height, min: 1, max: 8, step: 0.1 },
  });

  return { player, world, camera };
}
