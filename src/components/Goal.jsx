import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RigidBody } from "@react-three/rapier";
import { useGameStore } from "../store/gameStore.js";
import { WORLD } from "../game-config.js";

export function Goal({ position }) {
  const collected = useGameStore((state) => state.collected);
  const open = collected >= WORLD.crystalsToWin;
  const glow = useRef();

  useFrame((state) => {
    if (!glow.current) return;
    const pulse = 0.6 + Math.sin(state.clock.elapsedTime * 3) * 0.25;
    glow.current.material.emissiveIntensity = open ? pulse * 2 : 0.15;
    glow.current.scale.setScalar(open ? 1 + Math.sin(state.clock.elapsedTime * 2) * 0.05 : 0.85);
  });

  return (
    <group position={position}>
      <mesh position={[-1.1, 1.3, 0]} castShadow>
        <boxGeometry args={[0.28, 2.6, 0.28]} />
        <meshStandardMaterial color="#c2b280" roughness={0.8} />
      </mesh>
      <mesh position={[1.1, 1.3, 0]} castShadow>
        <boxGeometry args={[0.28, 2.6, 0.28]} />
        <meshStandardMaterial color="#c2b280" roughness={0.8} />
      </mesh>
      <mesh position={[0, 2.55, 0]} castShadow>
        <boxGeometry args={[2.5, 0.28, 0.32]} />
        <meshStandardMaterial color="#d8c48a" roughness={0.75} />
      </mesh>
      <mesh ref={glow} position={[0, 1.25, 0]}>
        <circleGeometry args={[0.85, 24]} />
        <meshStandardMaterial
          color={open ? "#7ef6ff" : "#4a6a72"}
          emissive={open ? "#7ef6ff" : "#22333a"}
          emissiveIntensity={open ? 1.4 : 0.15}
          transparent
          opacity={0.8}
          side={2}
        />
      </mesh>
      {open && (
        <RigidBody
          type="fixed"
          position={[0, 1.25, 0]}
          colliders="ball"
          sensor
          onIntersectionEnter={(event) => {
            if (event.other.rigidBodyObject?.userData?.type === "player") {
              useGameStore.getState().win();
            }
          }}
        >
          <mesh visible={false}>
            <sphereGeometry args={[0.9, 8, 8]} />
            <meshBasicMaterial />
          </mesh>
        </RigidBody>
      )}
    </group>
  );
}
