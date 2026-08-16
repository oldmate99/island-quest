import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RigidBody } from "@react-three/rapier";
import * as THREE from "three";

const pos = new THREE.Vector3();

export function MovingPlatform({ from, to, size }) {
  const body = useRef();

  useFrame((state) => {
    if (!body.current) return;
    const t = (Math.sin(state.clock.elapsedTime * 0.7) + 1) / 2;
    pos.set(
      THREE.MathUtils.lerp(from[0], to[0], t),
      THREE.MathUtils.lerp(from[1], to[1], t),
      THREE.MathUtils.lerp(from[2], to[2], t),
    );
    body.current.setNextKinematicTranslation(pos);
  });

  return (
    <RigidBody ref={body} type="kinematicPosition" position={from} colliders="cuboid" friction={1.4}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={size} />
        <meshStandardMaterial color="#d9a15c" roughness={0.7} />
      </mesh>
      <mesh position={[0, size[1] / 2 + 0.02, 0]} receiveShadow>
        <boxGeometry args={[size[0] * 0.92, 0.04, size[2] * 0.92]} />
        <meshStandardMaterial color="#5aaa52" roughness={0.85} />
      </mesh>
    </RigidBody>
  );
}
