
import { Canvas } from "@react-three/fiber";
import { Float, Stars } from "@react-three/drei";

import FloatingOrb from "./FloatingOrb";
import Particles from "./Particles";

export default function Scene() {
  return (
    <div className="three-scene">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={1} />

        <directionalLight
          position={[4, 5, 5]}
          intensity={2}
        />

        <pointLight
          position={[-3, 2, 3]}
          intensity={15}
          color="#00e5ff"
        />

        <Stars
          radius={80}
          depth={50}
          count={1500}
          factor={3}
          fade
        />

        <Particles />

        <Float
          speed={2}
          rotationIntensity={0.4}
          floatIntensity={0.7}
        >
          <FloatingOrb />
        </Float>
      </Canvas>
    </div>
  );
}
