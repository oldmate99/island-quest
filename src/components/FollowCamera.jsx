import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
const look = new THREE.Vector3();
const desired = new THREE.Vector3();

export function FollowCamera({ playerRef, distance, height, lookHeight, rotateSpeed }) {
  const { camera, gl } = useThree();
  const yaw = useRef(0);
  const pitch = useRef(0.28);
  const dragging = useRef(false);

  useEffect(() => {
    const el = gl.domElement;
    const onDown = (event) => {
      if (event.button === 0 || event.button === 2) dragging.current = true;
    };
    const onUp = () => {
      dragging.current = false;
    };
    const onMove = (event) => {
      if (!dragging.current) return;
      yaw.current -= event.movementX * rotateSpeed;
      pitch.current = THREE.MathUtils.clamp(pitch.current + event.movementY * rotateSpeed * 0.7, 0.05, 1.1);
    };
    const onContext = (event) => event.preventDefault();

    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointermove", onMove);
    el.addEventListener("contextmenu", onContext);
    return () => {
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointermove", onMove);
      el.removeEventListener("contextmenu", onContext);
    };
  }, [gl, rotateSpeed]);

  useFrame(() => {
    const player = playerRef.current;
    if (!player) return;
    const pos = player.currPos;
    const d = distance;
    const h = height + pitch.current * 2.4;
    desired.set(pos.x + Math.sin(yaw.current) * d, pos.y + h, pos.z + Math.cos(yaw.current) * d);
    camera.position.lerp(desired, 0.12);
    look.set(pos.x, pos.y + lookHeight, pos.z);
    camera.lookAt(look);
  });

  return null;
}
