import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RigidBody } from "@react-three/rapier";
import * as THREE from "three";
import { ENEMY } from "../game-config.js";
import { useGameStore } from "../store/gameStore.js";
import { EnemyModel } from "./ProceduralModels.jsx";

const pos = new THREE.Vector3();

export function Enemy({ from, to, speed = ENEMY.speed }) {
  const body = useRef();
  const visual = useRef();

  useFrame((state) => {
    if (!body.current) return;
    const t = (Math.sin(state.clock.elapsedTime * speed * 0.55) + 1) / 2;
    pos.set(
      THREE.MathUtils.lerp(from[0], to[0], t),
      THREE.MathUtils.lerp(from[1], to[1], t) + Math.abs(Math.sin(state.clock.elapsedTime * 6)) * 0.12,
      THREE.MathUtils.lerp(from[2], to[2], t),
    );
    body.current.setNextKinematicTranslation(pos);
    if (visual.current) {
      visual.current.rotation.y = Math.atan2(to[0] - from[0], to[2] - from[2]);
    }
  });

  return (
    <RigidBody
      ref={body}
      type="kinematicPosition"
      position={from}
      colliders="ball"
      sensor
      onIntersectionEnter={(event) => {
        if (event.other.rigidBodyObject?.userData?.type === "player") {
          useGameStore.getState().respawn();
        }
      }}
    >
      <group ref={visual}>
        <EnemyModel />
      </group>
    </RigidBody>
  );
}
