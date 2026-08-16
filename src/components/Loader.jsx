import { useProgress } from "@react-three/drei";

export function Loader() {
  const { active, progress } = useProgress();
  if (!active) return null;
  return (
    <div className="loader">
      <p>Loading the island…</p>
      <div className="loader-bar">
        <span style={{ width: `${Math.max(progress, 8)}%` }} />
      </div>
    </div>
  );
}
