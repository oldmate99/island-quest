import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RigidBody } from "@react-three/rapier";
import { useGameStore } from "../store/gameStore.js";
import { CrystalModel } from "./ProceduralModels.jsx";

export function Crystal({ id, position }) {
  const collected = useGameStore((state) => state.collectedIds[id]);
  const spin = useRef();

  useFrame((state) => {
    if (!spin.current || collected) return;
    spin.current.rotation.y = state.clock.elapsedTime * 1.6;
    spin.current.position.y = Math.sin(state.clock.elapsedTime * 2.4 + position[0]) * 0.12;
  });

  if (collected) return null;

  return (
    <RigidBody
      type="fixed"
      position={position}
      colliders="ball"
      sensor
      onIntersectionEnter={(event) => {
        if (event.other.rigidBodyObject?.userData?.type === "player") {
          useGameStore.getState().collect(id);
        }
      }}
    >
      <group ref={spin}>
        <CrystalModel />
        <pointLight color="#7ef6ff" intensity={2.2} distance={4} />
      </group>
    </RigidBody>
  );
}
