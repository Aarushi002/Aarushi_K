"use client";

import { useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { Suspense, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { EarthTechLogos } from "./EarthTechLogos";

const RED = "#ff1f1f";
const ORBIT_RADIUS = 1.75;

export function HeroEarthScene({ reducedMotion, dark }: { reducedMotion: boolean; dark: boolean }) {
  const earthRef = useRef<THREE.Group>(null);
  const ringsRef = useRef<THREE.Group>(null);
  const satRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const satCount = reducedMotion ? 4 : 12;
  const angles = useMemo(
    () => Array.from({ length: satCount }, (_, i) => (i / satCount) * Math.PI * 2),
    [satCount],
  );
  const satGeo = useMemo(() => new THREE.BoxGeometry(1, 1, 1), []);
  const satMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: RED,
        emissive: RED,
        emissiveIntensity: 0.4,
        metalness: 0.6,
        roughness: 0.3,
      }),
    [],
  );

  useLayoutEffect(() => {
    const mesh = satRef.current;
    if (!mesh) return;
    for (let i = 0; i < satCount; i++) {
      dummy.position.set(ORBIT_RADIUS, 0, 0);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, [satCount, dummy]);

  useFrame((state, dt) => {
    const m = reducedMotion ? 0 : 1;
    const t = state.clock.elapsedTime;

    if (earthRef.current) earthRef.current.rotation.y += dt * 0.12 * m;
    if (ringsRef.current) {
      ringsRef.current.rotation.z += dt * 0.028 * m;
      ringsRef.current.rotation.x += dt * 0.014 * m;
    }

    const mesh = satRef.current;
    if (!mesh) return;
    for (let i = 0; i < satCount; i++) {
      const a = angles[i]! + t * (0.45 + (i % 3) * 0.08) * m;
      dummy.position.set(
        Math.cos(a) * ORBIT_RADIUS,
        Math.sin(a * 2 + (i % 5) * 0.35) * 0.3,
        Math.sin(a) * ORBIT_RADIUS,
      );
      dummy.rotation.set(t * 0.5 + i, t * 0.3, 0);
      dummy.scale.setScalar(0.05 + (i % 4) * 0.012);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <>
      <Float speed={reducedMotion ? 0 : 1.2} rotationIntensity={0.2} floatIntensity={0.3}>
        <group ref={earthRef}>
          <mesh>
            <sphereGeometry args={[1, 48, 48]} />
            <meshStandardMaterial
              color={dark ? "#2a1012" : "#1f1416"}
              metalness={0.4}
              roughness={0.55}
              emissive="#3a0d0f"
              emissiveIntensity={0.35}
            />
          </mesh>
          <mesh>
            <sphereGeometry args={[1.008, 32, 32]} />
            <meshBasicMaterial color={RED} wireframe transparent opacity={0.14} />
          </mesh>
          <mesh scale={1.06}>
            <sphereGeometry args={[1, 32, 32]} />
            <meshBasicMaterial
              color={RED}
              transparent
              opacity={dark ? 0.1 : 0.06}
              side={THREE.BackSide}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        </group>

        <group ref={ringsRef}>
          <mesh rotation={[Math.PI / 2.4, 0.5, 0.2]}>
            <torusGeometry args={[1.28, 0.006, 8, 96]} />
            <meshBasicMaterial color={RED} transparent opacity={0.6} />
          </mesh>
          <mesh rotation={[Math.PI / 3.2, -0.4, -0.3]}>
            <torusGeometry args={[1.38, 0.005, 8, 96]} />
            <meshBasicMaterial color={dark ? "#f4eeee" : "#1b1516"} transparent opacity={0.35} />
          </mesh>
        </group>

        <Suspense fallback={null}>
          <EarthTechLogos reducedMotion={reducedMotion} />
        </Suspense>
      </Float>

      <instancedMesh ref={satRef} args={[satGeo, satMat, satCount]} frustumCulled={false} />

      <Sparkles
        count={reducedMotion ? 20 : 50}
        scale={[4.5, 4, 4]}
        size={dark ? 1.4 : 1.8}
        speed={reducedMotion ? 0 : 0.18}
        color={RED}
        opacity={dark ? 0.35 : 0.5}
      />

      <ambientLight intensity={0.5} />
      <directionalLight position={[6, 5, 3]} intensity={1.1} color="#ffffff" />
      <pointLight position={[-2, 3, 4]} intensity={1.4} color={RED} />
    </>
  );
}
