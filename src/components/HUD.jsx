import { WORLD } from "../game-config.js";
import { useGameStore } from "../store/gameStore.js";
import { formatTime } from "../formatTime.js";

export function HUD() {
  const collected = useGameStore((state) => state.collected);
  const elapsed = useGameStore((state) => state.elapsed);
  const needed = WORLD.crystalsToWin;

  return (
    <div className="hud">
      <div className="hud-card">
        <span className="hud-label">Crystals</span>
        <strong>
          {collected} / {needed}
        </strong>
      </div>
      <div className="hud-card">
        <span className="hud-label">Time</span>
        <strong>{formatTime(elapsed)}</strong>
      </div>
      <p className="hud-hint">
        WASD move · Space jump · Shift run · drag to look · T sliders · R restart
      </p>
    </div>
  );
}
