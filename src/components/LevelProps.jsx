import { GameModel } from "./GameModel.jsx";

export function LevelProps({ props }) {
  return (
    <>
      {props.map((item, index) => (
        <group
          key={`${item.model}-${index}`}
          position={item.position}
          rotation={item.rotation}
          scale={item.scale ?? 1}
        >
          <GameModel name={item.model} />
        </group>
      ))}
    </>
  );
}
