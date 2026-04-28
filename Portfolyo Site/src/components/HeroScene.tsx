import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

function FloatingObject({ position, index }: { position: [number, number, number], index: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<any>(null);
  const { mouse } = useThree();

  const randoms = useMemo(() => ({
    scale: Math.random() * 0.6 + 0.4,
    speedX: Math.random() * 0.3 + 0.1,
    speedY: Math.random() * 0.3 + 0.1,
    speedZ: Math.random() * 0.3 + 0.1,
    offset1: Math.random() * Math.PI * 2,
    offset2: Math.random() * Math.PI * 2,
    mouseX: (Math.random() - 0.5) * 3,
    mouseY: (Math.random() - 0.5) * 3,
    distort: Math.random() * 0.5 + 0.2,
  }), []);

  const color1 = useMemo(() => new THREE.Color('#f0ffc2'), []);
  const color2 = useMemo(() => new THREE.Color('#28396c'), []);

  useFrame((state, delta) => {
    if (!meshRef.current || !materialRef.current) return;
    const time = state.clock.elapsedTime;

    meshRef.current.rotation.x += delta * randoms.speedX * 0.5;
    meshRef.current.rotation.y += delta * randoms.speedY * 0.5;

    const floatX = Math.sin(time * randoms.speedX + randoms.offset1) * 2;
    const floatY = Math.cos(time * randoms.speedY + randoms.offset2) * 2;
    const floatZ = Math.sin(time * randoms.speedZ) * 1.5;

    const targetX = position[0] + floatX + mouse.x * randoms.mouseX;
    const targetY = position[1] + floatY + mouse.y * randoms.mouseY;
    const targetZ = position[2] + floatZ;

    meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, targetX, 0.03);
    meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, targetY, 0.03);
    meshRef.current.position.z = THREE.MathUtils.lerp(meshRef.current.position.z, targetZ, 0.03);

    const mixRatio = (Math.sin(time * 0.3 + index) + 1) / 2;
    materialRef.current.color.lerpColors(color2, color1, mixRatio);
  });

  return (
    <mesh ref={meshRef} position={position} scale={randoms.scale}>
      <sphereGeometry args={[1, 24, 24]} />
      <MeshDistortMaterial
        ref={materialRef}
        distort={randoms.distort}
        speed={1.5 + randoms.speedX}
        opacity={0.85}
        transparent={true}
        roughness={0.2}
        metalness={0.4}
        envMapIntensity={1.2}
      />
    </mesh>
  );
}

function Scene() {
  const objects = useMemo(() => {
    return Array.from({ length: 12 }).map(() => ({
      position: [
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 10 - 2,
      ] as [number, number, number],
    }));
  }, []);

  return (
    <>
      <ambientLight intensity={0.4} />
      <spotLight position={[10, 10, 10]} intensity={2.0} angle={0.2} penumbra={1} color="#f0ffc2" />
      <pointLight position={[-10, -10, -10]} color="#8899cc" intensity={1} />

      {objects.map((obj, i) => (
        <FloatingObject key={i} position={obj.position} index={i} />
      ))}
      <Environment preset="studio" />
    </>
  );
}

export default function HeroScene({ isVisible }: { isVisible: boolean }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 45 }}
      dpr={[1, 1.5]}
      frameloop={isVisible ? 'always' : 'never'}
      gl={{ antialias: false, powerPreference: 'high-performance' }}
    >
      <Scene />
    </Canvas>
  );
}
