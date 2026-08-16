import { Instances, Instance } from "@react-three/drei";
import { GameModel } from "./GameModel.jsx";
import { TreeModel, PalmModel, RockModel, BushModel, MushroomModel, TotemModel } from "./ProceduralModels.jsx";

const INSTANCED = {
  tree: { Model: TreeModel, geometry: null },
  palm: { Model: PalmModel },
  rock: { Model: RockModel },
  bush: { Model: BushModel },
};

export function LevelProps({ props }) {
  const groups = {};
  for (const item of props) {
    const key = item.model;
    if (!groups[key]) groups[key] = [];
    groups[key].push(item);
  }

  return (
    <>
      {Object.entries(groups).map(([model, items]) => {
        if (items.length >= 3 && INSTANCED[model]) {
          return <InstancedPropGroup key={model} model={model} items={items} />;
        }
        return items.map((item, index) => (
          <group
            key={`${model}-${index}`}
            position={item.position}
            rotation={item.rotation}
            scale={item.scale ?? 1}
          >
            <GameModel name={model} />
          </group>
        ));
      })}
    </>
  );
}

function InstancedPropGroup({ model, items }) {
  if (model === "tree") {
    return (
      <>
        <Instances limit={items.length} castShadow receiveShadow>
          <cylinderGeometry args={[0.18, 0.28, 1.4, 6]} />
          <meshStandardMaterial color="#6b3f24" roughness={0.9} />
          {items.map((item, i) => (
            <Instance key={`t-${i}`} position={[item.position[0], item.position[1] + 0.7 * (item.scale ?? 1), item.position[2]]} scale={item.scale ?? 1} />
          ))}
        </Instances>
        <Instances limit={items.length} castShadow>
          <coneGeometry args={[1.15, 1.5, 7]} />
          <meshStandardMaterial color="#2f8f46" roughness={0.7} />
          {items.map((item, i) => (
            <Instance key={`c1-${i}`} position={[item.position[0], item.position[1] + 1.7 * (item.scale ?? 1), item.position[2]]} scale={item.scale ?? 1} />
          ))}
        </Instances>
        <Instances limit={items.length} castShadow>
          <coneGeometry args={[0.85, 1.15, 7]} />
          <meshStandardMaterial color="#1f6b34" roughness={0.7} />
          {items.map((item, i) => (
            <Instance key={`c2-${i}`} position={[item.position[0], item.position[1] + 2.45 * (item.scale ?? 1), item.position[2]]} scale={item.scale ?? 1} />
          ))}
        </Instances>
      </>
    );
  }

  return items.map((item, index) => (
    <group key={`${model}-${index}`} position={item.position} scale={item.scale ?? 1}>
      {model === "palm" && <PalmModel />}
      {model === "rock" && <RockModel />}
      {model === "bush" && <BushModel />}
      {model === "mushroom" && <MushroomModel />}
      {model === "totem" && <TotemModel />}
    </group>
  ));
}
