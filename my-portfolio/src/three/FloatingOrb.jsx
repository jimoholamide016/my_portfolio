
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

export default function FloatingOrb() {
  const orbRef = useRef(null);

  useFrame((state, delta) => {
    if (!orbRef.current) return;

    orbRef.current.rotation.x += delta * 0.25;
    orbRef.current.rotation.y += delta * 0.4;

    orbRef.current.position.y =
      Math.sin(state.clock.elapsedTime) * 0.25;
  });

  return (
    <group ref={orbRef}>
      {/* Main blue object */}
      <mesh>
        <icosahedronGeometry args={[1.4, 2]} />
        <meshStandardMaterial
          color="#0066ff"
          emissive="#0044ff"
          emissiveIntensity={1.5}
          metalness={0.7}
          roughness={0.2}
          flatShading
        />
      </mesh>

      {/* Outer glowing wireframe */}
      <mesh scale={1.12}>
        <icosahedronGeometry args={[1.4, 1]} />
        <meshBasicMaterial
          color="#00e5ff"
          wireframe
          transparent
          opacity={0.8}
        />
      </mesh>
    </group>
  );
}
