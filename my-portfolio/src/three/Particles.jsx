import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";

function createPositions(count) {
  let seed = 123456789;
  const points = [];

  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  for (let i = 0; i < count; i++) {
    points.push(
      (random() - 0.5) * 12,
      (random() - 0.5) * 8,
      (random() - 0.5) * 8
    );
  }

  return new Float32Array(points);
}

export default function Particles() {
  const particlesRef = useRef(null);

  const positions = useMemo(() => createPositions(500), []);

  useFrame((state, delta) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y += delta * 0.025;
      particlesRef.current.rotation.x += delta * 0.01;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>

      <pointsMaterial
        color="#00e5ff"
        size={0.035}
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  );
}
