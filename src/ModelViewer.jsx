import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";

function CarModel() {
  const { scene } = useGLTF("/model.glb"); 
  return <primitive object={scene} scale={1.5} position={[0, 0, 0]} />;
}

export default function ModelViewer() {
  return (
    <Canvas
      style={{ background: "#c5c9ae" }}
      camera={{ position: [0, 2, 12], fov: 45 }}
    >
      <ambientLight intensity={1} />
      <directionalLight position={[10, 10, 10]} intensity={1.5} />
      <OrbitControls autoRotate  />
      <CarModel />
    </Canvas>
  );
}
