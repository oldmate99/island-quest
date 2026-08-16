import { Suspense, useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { KeyboardControls, Sky, SoftShadows } from "@react-three/drei";
import { Physics } from "@react-three/rapier";
import { CAMERA, KEYS } from "./game-config.js";
import { crystals, enemies, platforms, goal, props } from "./level.js";
import { useGameStore } from "./store/gameStore.js";
import { Island, Ocean } from "./components/Island.jsx";
import { Player } from "./components/Player.jsx";
import { PlayerInput } from "./components/PlayerInput.jsx";
import { FollowCamera } from "./components/FollowCamera.jsx";
import { LevelProps } from "./components/LevelProps.jsx";
import { Crystal } from "./components/Crystal.jsx";
import { Enemy } from "./components/Enemy.jsx";
import { MovingPlatform } from "./components/MovingPlatform.jsx";
import { Goal } from "./components/Goal.jsx";
import { TunePanel } from "./components/TunePanel.jsx";
import { useLiveTuning } from "./useLiveTuning.js";

const keyboardMap = [
  { name: "forward", keys: ["ArrowUp", "KeyW"] },
  { name: "backward", keys: ["ArrowDown", "KeyS"] },
  { name: "leftward", keys: ["ArrowLeft", "KeyA"] },
  { name: "rightward", keys: ["ArrowRight", "KeyD"] },
  { name: "jump", keys: ["Space"] },
  { name: "run", keys: ["ShiftLeft", "ShiftRight"] },
];

function Timer() {
  useFrame(() => {
    useGameStore.getState().tick(performance.now());
  });
  return null;
}

function Scene({ playerRef, tuning, paused, spawnNonce }) {
  return (
    <>
      <color attach="background" args={["#7ec8e3"]} />
      <fog attach="fog" args={["#7ec8e3", 28, 70]} />
      <Sky sunPosition={[40, 18, 10]} turbidity={4} rayleigh={0.6} />
      <hemisphereLight args={["#fff1c9", "#3d6b45", 0.85]} />
      <directionalLight
        castShadow
        position={[18, 24, 10]}
        intensity={1.35}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-far={60}
        shadow-camera-left={-24}
        shadow-camera-right={24}
        shadow-camera-top={24}
        shadow-camera-bottom={-24}
      />
      <SoftShadows size={12} samples={8} focus={0.8} />

      <Physics gravity={[0, tuning.world.gravity, 0]} paused={paused}>
        <Island />
        <Ocean />
        <LevelProps props={props} />
        {crystals.map((crystal) => (
          <Crystal key={crystal.id} {...crystal} />
        ))}
        {enemies.map((enemy) => (
          <Enemy key={enemy.id} {...enemy} />
        ))}
        {platforms.map((platform) => (
          <MovingPlatform key={platform.id} {...platform} />
        ))}
        <Goal position={goal.position} />
        <Player
          key={spawnNonce}
          playerRef={playerRef}
          runSpeed={tuning.player.runSpeed}
          walkSpeed={tuning.player.walkSpeed}
          jumpStrength={tuning.player.jumpStrength}
          maxJumps={tuning.player.maxJumps}
          paused={paused}
        />
        <PlayerInput playerRef={playerRef} />
      </Physics>

      <FollowCamera
        playerRef={playerRef}
        distance={tuning.camera.distance}
        height={tuning.camera.height}
        lookHeight={CAMERA.lookHeight}
        rotateSpeed={CAMERA.rotateSpeed}
      />
      <Timer />
    </>
  );
}

export function Game({ tuneOpen, setTuneOpen }) {
  const playerRef = useRef(null);
  const tuning = useLiveTuning();
  const status = useGameStore((state) => state.status);
  const spawnNonce = useGameStore((state) => state.spawnNonce);
  const paused = status === "won";

  useEffect(() => {
    const onKey = (event) => {
      if (event.code === KEYS.toggleTune) {
        setTuneOpen((open) => !open);
      }
      if (event.code === KEYS.restart) {
        useGameStore.getState().restart();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setTuneOpen]);

  return (
    <>
      <TunePanel open={tuneOpen} />
      <KeyboardControls map={keyboardMap}>
        <Canvas
          shadows
          dpr={[1, 1.5]}
          camera={{ fov: 50, position: [0, 8, 16], near: 0.1, far: 120 }}
          gl={{ antialias: true, powerPreference: "high-performance" }}
        >
          <Suspense fallback={null}>
            <Scene
              playerRef={playerRef}
              tuning={tuning}
              paused={paused}
              spawnNonce={spawnNonce}
            />
          </Suspense>
        </Canvas>
      </KeyboardControls>
    </>
  );
}
