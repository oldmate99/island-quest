import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";

const COLORS = {
  bark: "#6b3f24",
  leaf: "#2f8f46",
  leafDark: "#1f6b34",
  palm: "#2fa85a",
  trunk: "#8a5a32",
  rock: "#8b8378",
  rockDark: "#6a635b",
  grass: "#3d9a4a",
  dirt: "#c47a3a",
  crystal: "#5ce1ff",
  mushroomStem: "#f3e6c8",
  mushroomCap: "#e23b3b",
  mushroomSpot: "#fff6d8",
  totem: "#c9853e",
  totemDark: "#8a5524",
  skin: "#f0c09a",
  shirt: "#ef6b4a",
  shorts: "#3a6ea5",
  hair: "#3b2416",
  slime: "#7b4dff",
  slimeDark: "#4b2ab8",
  eye: "#1a1220",
};

export function TreeModel({ scale = 1 }) {
  return (
    <group scale={scale}>
      <mesh position={[0, 0.7, 0]} castShadow>
        <cylinderGeometry args={[0.18, 0.28, 1.4, 6]} />
        <meshStandardMaterial color={COLORS.bark} roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.7, 0]} castShadow>
        <coneGeometry args={[1.15, 1.5, 7]} />
        <meshStandardMaterial color={COLORS.leaf} roughness={0.7} />
      </mesh>
      <mesh position={[0, 2.45, 0]} castShadow>
        <coneGeometry args={[0.85, 1.15, 7]} />
        <meshStandardMaterial color={COLORS.leafDark} roughness={0.7} />
      </mesh>
    </group>
  );
}

export function PalmModel({ scale = 1 }) {
  return (
    <group scale={scale}>
      <mesh position={[0, 1.2, 0]} rotation={[0.08, 0, 0.04]} castShadow>
        <cylinderGeometry args={[0.12, 0.22, 2.4, 6]} />
        <meshStandardMaterial color={COLORS.trunk} roughness={0.85} />
      </mesh>
      {[0, 1, 2, 3, 4].map((i) => (
        <mesh
          key={i}
          position={[
            Math.sin((i / 5) * Math.PI * 2) * 0.55,
            2.45,
            Math.cos((i / 5) * Math.PI * 2) * 0.55,
          ]}
          rotation={[0.7, (i / 5) * Math.PI * 2, 0]}
          castShadow
        >
          <boxGeometry args={[0.22, 0.08, 1.4]} />
          <meshStandardMaterial color={COLORS.palm} roughness={0.6} />
        </mesh>
      ))}
    </group>
  );
}

export function RockModel({ scale = 1 }) {
  return (
    <group scale={scale}>
      <mesh position={[0, 0.38, 0]} rotation={[0.1, 0.4, 0.05]} castShadow>
        <dodecahedronGeometry args={[0.55, 0]} />
        <meshStandardMaterial color={COLORS.rock} roughness={0.95} />
      </mesh>
      <mesh position={[0.35, 0.22, 0.1]} rotation={[0.2, 1.1, 0]} castShadow>
        <dodecahedronGeometry args={[0.32, 0]} />
        <meshStandardMaterial color={COLORS.rockDark} roughness={0.95} />
      </mesh>
    </group>
  );
}

export function BushModel({ scale = 1 }) {
  return (
    <group scale={scale}>
      <mesh position={[0, 0.35, 0]} castShadow>
        <icosahedronGeometry args={[0.45, 0]} />
        <meshStandardMaterial color={COLORS.leaf} roughness={0.8} />
      </mesh>
      <mesh position={[0.28, 0.28, 0.1]} castShadow>
        <icosahedronGeometry args={[0.3, 0]} />
        <meshStandardMaterial color={COLORS.leafDark} roughness={0.8} />
      </mesh>
      <mesh position={[-0.22, 0.26, -0.12]} castShadow>
        <icosahedronGeometry args={[0.28, 0]} />
        <meshStandardMaterial color={COLORS.grass} roughness={0.8} />
      </mesh>
    </group>
  );
}

export function CrystalModel({ scale = 1 }) {
  return (
    <group scale={scale}>
      <mesh castShadow>
        <octahedronGeometry args={[0.45, 0]} />
        <meshStandardMaterial
          color={COLORS.crystal}
          emissive={COLORS.crystal}
          emissiveIntensity={0.55}
          roughness={0.15}
          metalness={0.2}
          transparent
          opacity={0.92}
        />
      </mesh>
    </group>
  );
}

export function MushroomModel({ scale = 1 }) {
  return (
    <group scale={scale}>
      <mesh position={[0, 0.28, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.16, 0.5, 8]} />
        <meshStandardMaterial color={COLORS.mushroomStem} roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.58, 0]} castShadow>
        <sphereGeometry args={[0.42, 10, 8, 0, Math.PI * 2, 0, Math.PI / 1.7]} />
        <meshStandardMaterial color={COLORS.mushroomCap} roughness={0.55} />
      </mesh>
      <mesh position={[0.16, 0.72, 0.18]}>
        <sphereGeometry args={[0.08, 6, 6]} />
        <meshStandardMaterial color={COLORS.mushroomSpot} />
      </mesh>
      <mesh position={[-0.18, 0.66, 0.08]}>
        <sphereGeometry args={[0.06, 6, 6]} />
        <meshStandardMaterial color={COLORS.mushroomSpot} />
      </mesh>
    </group>
  );
}

export function TotemModel({ scale = 1 }) {
  return (
    <group scale={scale}>
      <mesh position={[0, 0.7, 0]} castShadow>
        <boxGeometry args={[0.7, 1.4, 0.55]} />
        <meshStandardMaterial color={COLORS.totem} roughness={0.85} />
      </mesh>
      <mesh position={[0, 1.55, 0]} castShadow>
        <boxGeometry args={[0.55, 0.45, 0.5]} />
        <meshStandardMaterial color={COLORS.totemDark} roughness={0.85} />
      </mesh>
      <mesh position={[-0.14, 1.58, 0.26]}>
        <boxGeometry args={[0.12, 0.12, 0.08]} />
        <meshStandardMaterial color="#1a1220" />
      </mesh>
      <mesh position={[0.14, 1.58, 0.26]}>
        <boxGeometry args={[0.12, 0.12, 0.08]} />
        <meshStandardMaterial color="#1a1220" />
      </mesh>
    </group>
  );
}

export function EnemyModel({ scale = 1 }) {
  return (
    <group scale={scale}>
      <mesh castShadow>
        <sphereGeometry args={[0.48, 10, 8]} />
        <meshStandardMaterial color={COLORS.slime} roughness={0.35} />
      </mesh>
      <mesh position={[0, -0.12, 0]} scale={[1.05, 0.55, 1.05]}>
        <sphereGeometry args={[0.42, 10, 8]} />
        <meshStandardMaterial color={COLORS.slimeDark} roughness={0.4} />
      </mesh>
      <mesh position={[-0.16, 0.16, 0.38]}>
        <sphereGeometry args={[0.09, 8, 8]} />
        <meshStandardMaterial color="#fff" />
      </mesh>
      <mesh position={[0.16, 0.16, 0.38]}>
        <sphereGeometry args={[0.09, 8, 8]} />
        <meshStandardMaterial color="#fff" />
      </mesh>
      <mesh position={[-0.16, 0.16, 0.46]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshStandardMaterial color={COLORS.eye} />
      </mesh>
      <mesh position={[0.16, 0.16, 0.46]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshStandardMaterial color={COLORS.eye} />
      </mesh>
    </group>
  );
}

export function HeroModel({ scale = 1, limbPhase = 0, grounded = true, playerRef }) {
  const group = useRef();
  const leftArm = useRef();
  const rightArm = useRef();
  const leftLeg = useRef();
  const rightLeg = useRef();
  const phase = useRef(0);

  useFrame((_, dt) => {
    const player = playerRef?.current;
    const onGround = player ? player.isOnGround : grounded;
    const speed = player?.moveSpeed ?? 0;
    phase.current += dt * (onGround && speed > 0.4 ? 6 + speed : 1.2);
    const t = player ? phase.current : limbPhase;
    const swing = onGround ? Math.sin(t) * 0.7 : 0.35;
    const bob = onGround ? Math.abs(Math.sin(t)) * 0.04 : 0;
    if (group.current) group.current.position.y = bob;
    if (leftArm.current) leftArm.current.rotation.x = swing;
    if (rightArm.current) rightArm.current.rotation.x = -swing;
    if (leftLeg.current) leftLeg.current.rotation.x = -swing;
    if (rightLeg.current) rightLeg.current.rotation.x = swing;
  });

  const swing = grounded ? Math.sin(limbPhase) * 0.7 : 0.35;
  const bob = grounded ? Math.abs(Math.sin(limbPhase)) * 0.04 : 0;

  const limbs = useMemo(
    () => ({
      arm: [0.08, 0.42, 0.08],
      leg: [0.1, 0.48, 0.1],
    }),
    [],
  );

  return (
    <group scale={scale} position={[0, -0.72, 0]}>
      <group ref={group} position={[0, bob, 0]}>
        <mesh position={[0, 0.95, 0]} castShadow>
          <capsuleGeometry args={[0.22, 0.38, 4, 8]} />
          <meshStandardMaterial color={COLORS.shirt} roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.72, 0]} castShadow>
          <boxGeometry args={[0.48, 0.22, 0.32]} />
          <meshStandardMaterial color={COLORS.shorts} roughness={0.7} />
        </mesh>
        <mesh position={[0, 1.38, 0]} castShadow>
          <sphereGeometry args={[0.22, 10, 10]} />
          <meshStandardMaterial color={COLORS.skin} roughness={0.6} />
        </mesh>
        <mesh position={[0, 1.52, -0.02]}>
          <sphereGeometry args={[0.23, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2.2]} />
          <meshStandardMaterial color={COLORS.hair} roughness={0.9} />
        </mesh>
        <mesh position={[-0.08, 1.4, 0.18]}>
          <sphereGeometry args={[0.035, 8, 8]} />
          <meshStandardMaterial color={COLORS.eye} />
        </mesh>
        <mesh position={[0.08, 1.4, 0.18]}>
          <sphereGeometry args={[0.035, 8, 8]} />
          <meshStandardMaterial color={COLORS.eye} />
        </mesh>
        <group ref={leftArm} position={[-0.3, 1.12, 0]} rotation={[swing, 0, 0.15]}>
          <mesh position={[0, -0.18, 0]} castShadow>
            <capsuleGeometry args={[limbs.arm[0], limbs.arm[1], 3, 6]} />
            <meshStandardMaterial color={COLORS.skin} />
          </mesh>
        </group>
        <group ref={rightArm} position={[0.3, 1.12, 0]} rotation={[-swing, 0, -0.15]}>
          <mesh position={[0, -0.18, 0]} castShadow>
            <capsuleGeometry args={[limbs.arm[0], limbs.arm[1], 3, 6]} />
            <meshStandardMaterial color={COLORS.skin} />
          </mesh>
        </group>
        <group ref={leftLeg} position={[-0.12, 0.68, 0]} rotation={[-swing, 0, 0]}>
          <mesh position={[0, -0.22, 0]} castShadow>
            <capsuleGeometry args={[limbs.leg[0], limbs.leg[1], 3, 6]} />
            <meshStandardMaterial color={COLORS.shorts} />
          </mesh>
        </group>
        <group ref={rightLeg} position={[0.12, 0.68, 0]} rotation={[swing, 0, 0]}>
          <mesh position={[0, -0.22, 0]} castShadow>
            <capsuleGeometry args={[limbs.leg[0], limbs.leg[1], 3, 6]} />
            <meshStandardMaterial color={COLORS.shorts} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

const FALLBACKS = {
  tree: TreeModel,
  palm: PalmModel,
  rock: RockModel,
  bush: BushModel,
  crystal: CrystalModel,
  mushroom: MushroomModel,
  totem: TotemModel,
  enemy: EnemyModel,
  hero: HeroModel,
};

export function ProceduralModel({ name, scale = 1, ...rest }) {
  const Comp = FALLBACKS[name];
  if (!Comp) {
    return (
      <mesh scale={scale} castShadow>
        <boxGeometry args={[0.6, 0.6, 0.6]} />
        <meshStandardMaterial color="#ff59c7" />
      </mesh>
    );
  }
  return <Comp scale={scale} {...rest} />;
}
