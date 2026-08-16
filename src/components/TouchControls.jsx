import { useEffect, useState } from "react";
import { Joystick, VirtualButton } from "ecctrl/input";

function isTouchDevice() {
  return window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window;
}

export function TouchControls() {
  const [touch, setTouch] = useState(false);

  useEffect(() => {
    setTouch(isTouchDevice());
  }, []);

  if (!touch) return null;

  return (
    <div className="touch-controls">
      <Joystick />
      <VirtualButton id="jump" label="Jump" />
    </div>
  );
}
