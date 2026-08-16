import { useFrame } from "@react-three/fiber";
import { useKeyboardControls } from "@react-three/drei";
import { useButtonStore, useJoystickStore } from "ecctrl/input";

export function PlayerInput({ playerRef }) {
  const [, getKeys] = useKeyboardControls();

  useFrame(() => {
    const player = playerRef.current;
    if (!player) return;
    const keys = getKeys();
    const joystick = useJoystickStore.getState().joysticks.default;
    const jumpButton = useButtonStore.getState().buttons.jump;
    player.setMovement({
      forward: keys.forward,
      backward: keys.backward,
      leftward: keys.leftward,
      rightward: keys.rightward,
      run: keys.run,
      jump: Boolean(keys.jump || jumpButton),
      joystick: joystick?.active ? { x: joystick.x, y: joystick.y } : { x: 0, y: 0 },
    });
  });

  return null;
}
