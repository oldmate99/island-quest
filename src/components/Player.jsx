import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Ecctrl } from "ecctrl";
import { PLAYER, WORLD } from "../game-config.js";
import { useGameStore } from "../store/gameStore.js";
import { HeroModel } from "./ProceduralModels.jsx";

export function Player({ playerRef, runSpeed, walkSpeed, jumpStrength, maxJumps, paused }) {
  const jumpsLeft = useRef(maxJumps);
  const jumpWasDown = useRef(false);
  const groundedWas = useRef(false);

  useEffect(() => {
    jumpsLeft.current = maxJumps;
  }, [maxJumps]);

  useFrame(() => {
    const player = playerRef.current;
    if (!player || paused) return;

    if (player.currPos.y < WORLD.fallY) {
      useGameStore.getState().respawn();
      return;
    }

    const grounded = player.isOnGround;
    const jumpDown = Boolean(player.input?.jump);

    if (grounded && !groundedWas.current) {
      jumpsLeft.current = maxJumps;
    }
    if (grounded && player.jumpActive) {
      jumpsLeft.current = Math.max(0, maxJumps - 1);
    }
    if (!grounded && jumpDown && !jumpWasDown.current && jumpsLeft.current > 0 && !player.jumpActive) {
      const vel = player.body.linvel();
      player.body.setLinvel({ x: vel.x, y: jumpStrength, z: vel.z }, true);
      jumpsLeft.current -= 1;
    }

    groundedWas.current = grounded;
    jumpWasDown.current = jumpDown;
  });

  return (
    <Ecctrl
      ref={playerRef}
      position={WORLD.spawn}
      debug={false}
      enable={!paused}
      capsuleRadius={PLAYER.capsuleRadius}
      capsuleHalfHeight={PLAYER.capsuleHalfHeight}
      maxWalkVel={walkSpeed}
      maxRunVel={runSpeed}
      jumpVel={jumpStrength}
      floatHeight={0.18}
      enableToggleRun
      followPlatform
      userData={{ type: "player" }}
    >
      <HeroModel playerRef={playerRef} />
    </Ecctrl>
  );
}
