import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { SkillItem } from '../data/skills';

interface SkillsOrbitSceneProps {
  skills: SkillItem[];
  selectedId: string | null;
  onSelect: (skill: SkillItem) => void;
  prefersReducedMotion: boolean;
}

function OrbitSystem({
  skills,
  selectedId,
  onSelect,
  prefersReducedMotion,
}: SkillsOrbitSceneProps) {
  const groupRef = useRef<THREE.Group>(null);

  const positions = useMemo(() => {
    return skills.map((skill, idx) => {
      const angle = (idx / Math.max(skills.length, 1)) * Math.PI * 2;
      const radius = idx % 2 === 0 ? 1.85 : 1.25;
      const y = ((idx % 3) - 1) * 0.34;
      return {
        skill,
        pos: [Math.cos(angle) * radius, y, Math.sin(angle) * radius] as [
          number,
          number,
          number,
        ],
      };
    });
  }, [skills]);

  useFrame((_, delta) => {
    if (groupRef.current && !prefersReducedMotion) {
      groupRef.current.rotation.y += Math.min(delta, 0.05) * 0.16;
    }
  });

  return (
    <>
      <group ref={groupRef}>
        {/* Central Core */}
        <mesh>
          <icosahedronGeometry args={[0.42, 1]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#0284c7"
            emissiveIntensity={0.6}
            wireframe
          />
        </mesh>

        {/* Orbit rings */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.23, 1.26, 64]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.18} side={THREE.DoubleSide} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.83, 1.86, 64]} />
          <meshBasicMaterial color="#8b5cf6" transparent opacity={0.18} side={THREE.DoubleSide} />
        </mesh>

        {positions.map(({ skill, pos }) => {
          const isSelected = skill.id === selectedId;
          return (
            <group key={skill.id} position={pos}>
              <mesh
                onPointerOver={(e) => {
                  e.stopPropagation();
                  document.body.style.cursor = 'pointer';
                }}
                onPointerOut={() => {
                  document.body.style.cursor = 'auto';
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(skill);
                }}
              >
                <sphereGeometry args={[isSelected ? 0.17 : 0.12, 20, 20]} />
                <meshStandardMaterial
                  color={skill.accent}
                  emissive={skill.accent}
                  emissiveIntensity={isSelected ? 0.9 : 0.35}
                  roughness={0.25}
                  metalness={0.6}
                />
              </mesh>
              <Html center distanceFactor={6.5} position={[0, 0.24, 0]}>
                <button
                  type="button"
                  onClick={() => onSelect(skill)}
                  className={`whitespace-nowrap rounded-md border px-1.5 py-0.5 font-mono text-[10px] transition ${
                    isSelected
                      ? 'border-cyan-300 bg-cyan-500/30 text-white shadow-[0_0_12px_rgba(56,189,248,0.45)]'
                      : 'border-white/15 bg-slate-950/80 text-slate-200 hover:border-cyan-400/50'
                  }`}
                >
                  {skill.name}
                </button>
              </Html>
            </group>
          );
        })}
      </group>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate={false}
        maxPolarAngle={Math.PI * 0.65}
        minPolarAngle={Math.PI * 0.25}
      />
    </>
  );
}

export function SkillsOrbitScene(props: SkillsOrbitSceneProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 1.5, 4.7], fov: 45 }}
      gl={{ antialias: true }}
      className="h-full w-full"
    >
      <color attach="background" args={['#060a14']} />
      <ambientLight intensity={0.6} />
      <pointLight position={[3, 4, 3]} intensity={1.2} color="#38bdf8" />
      <pointLight position={[-3, -2, -3]} intensity={0.8} color="#8b5cf6" />
      <Suspense fallback={null}>
        <OrbitSystem {...props} />
      </Suspense>
    </Canvas>
  );
}
