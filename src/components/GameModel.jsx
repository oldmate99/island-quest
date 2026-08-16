import { Component, Suspense } from "react";
import { useGLTF } from "@react-three/drei";
import { MODELS, getModel } from "../models.js";
import { ProceduralModel } from "./ProceduralModels.jsx";

for (const def of Object.values(MODELS)) {
  if (def.fallback !== "hero" && def.fallback !== "enemy") {
    useGLTF.preload(def.file);
  }
}

const missingFiles = new Set();

function GltfModel({ url, scale = 1 }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene.clone()} scale={scale} />;
}

class ModelErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onError?.();
  }

  render() {
    if (this.state.failed) return this.props.fallback;
    return this.props.children;
  }
}

export function GameModel({ name, scale = 1, ...rest }) {
  const def = getModel(name);
  if (missingFiles.has(def.file) || def.fallback === "hero" || def.fallback === "enemy") {
    return <ProceduralModel name={def.fallback} scale={scale} {...rest} />;
  }

  return (
    <ModelErrorBoundary
      fallback={<ProceduralModel name={def.fallback} scale={scale} {...rest} />}
      onError={() => missingFiles.add(def.file)}
    >
      <Suspense fallback={<ProceduralModel name={def.fallback} scale={scale} {...rest} />}>
        <GltfModel url={def.file} scale={scale} />
      </Suspense>
    </ModelErrorBoundary>
  );
}
