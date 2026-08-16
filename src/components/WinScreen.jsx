import { useGameStore } from "../store/gameStore.js";
import { formatTime } from "../formatTime.js";

export function WinScreen() {
  const status = useGameStore((state) => state.status);
  const elapsed = useGameStore((state) => state.elapsed);
  if (status !== "won") return null;

  return (
    <div className="win-screen">
      <div className="win-card">
        <p className="win-kicker">Island Quest</p>
        <h1>You did it!</h1>
        <p className="win-time">Time {formatTime(elapsed)}</p>
        <p>Race again and try to beat that time.</p>
        <button type="button" onClick={() => useGameStore.getState().restart()}>
          Play again
        </button>
      </div>
    </div>
  );
}
