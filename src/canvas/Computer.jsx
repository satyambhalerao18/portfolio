import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";

function Monitor() {

  const { scene } = useGLTF("/models/monitor.glb"); // IMPORTANT
    // const { scene } = useGLTF("/models/55.glb"); // IMPORTANT


  return (
    <primitive
      object={scene}
      scale={5}
      position={[0,-0.5,0]}
      rotation={[0,0.5,0]}
    />
  );
}

export default function ComputerCanvas() {
  return (
    <Canvas
      style={{ width: "100%", height: "100%" }}
      camera={{ position: [4,2,6], fov: 35 }}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[2,5,2]} />

      <Monitor />

      <OrbitControls enableZoom={false} />
    </Canvas>
  );
}