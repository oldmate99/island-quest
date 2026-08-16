import { RigidBody } from "@react-three/rapier";
import { island } from "../level.js";

export function Island() {
  const { radius, height } = island;

  return (
    <group>
      <RigidBody type="fixed" colliders="trimesh" friction={1.2}>
        <mesh receiveShadow position={[0, -height / 2, 0]}>
          <cylinderGeometry args={[radius, radius * 0.92, height, 48]} />
          <meshStandardMaterial color="#d08a45" roughness={0.95} />
        </mesh>
        <mesh receiveShadow position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[radius - 0.15, 48]} />
          <meshStandardMaterial color="#4caf55" roughness={0.85} />
        </mesh>
      </RigidBody>

      <mesh position={[0, -height - 0.4, 0]} receiveShadow>
        <cylinderGeometry args={[radius * 0.72, radius * 0.55, 1.2, 32]} />
        <meshStandardMaterial color="#b56a2e" roughness={1} />
      </mesh>

      {Array.from({ length: 16 }, (_, i) => {
        const a = (i / 16) * Math.PI * 2;
        const r = radius - 0.6;
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * r, 0.15, Math.sin(a) * r]}
            rotation={[0.2, a, 0.1]}
            castShadow
            receiveShadow
          >
            <dodecahedronGeometry args={[0.45 + (i % 3) * 0.12, 0]} />
            <meshStandardMaterial color={i % 2 ? "#7d766c" : "#9a9186"} roughness={1} />
          </mesh>
        );
      })}
    </group>
  );
}

export function Ocean() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.6, 0]} receiveShadow>
      <circleGeometry args={[80, 48]} />
      <meshStandardMaterial color="#2a8fbf" roughness={0.25} metalness={0.15} />
    </mesh>
  );
}
