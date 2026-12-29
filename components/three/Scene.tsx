"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  Sparkles,
  Stars,
} from "@react-three/drei";
import * as THREE from "three";
import Robot from "./Robot";
import { robotBus } from "@/lib/robotBus";

function CameraRig() {
  useFrame((state, dt) => {
    const { camera } = state;
    const p = robotBus.scroll;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, robotBus.pointer.x * 0.35, 2, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, 0.4 + robotBus.pointer.y * 0.2 - p * 0.6, 2, dt);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

function Grid() {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (!ref.current) return;
    // Infinite scroll illusion: grid drifts toward the camera
    ref.current.position.z = (ref.current.position.z + dt * 0.6) % 2;
  });
  return (
    <group ref={ref}>
      <gridHelper args={[80, 40, "#1aa9d6", "#0c2a3d"]} position={[0, -2.6, 0]} />
    </group>
  );
}

function Debris() {
  const shapes = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => {
        const a = (i / 14) * Math.PI * 2;
        const r = 7 + (i % 3) * 2.5;
        return {
          pos: [Math.cos(a) * r, (i % 5) - 1.5, -6 - Math.sin(a) * 4] as [number, number, number],
          scale: 0.2 + ((i * 37) % 10) / 22,
          kind: i % 3,
        };
      }),
    [],
  );
  const group = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (!group.current) return;
    group.current.rotation.y += dt * 0.03;
    group.current.position.y = THREE.MathUtils.damp(group.current.position.y, robotBus.scroll * 6, 3, dt);
  });
  return (
    <group ref={group}>
      {shapes.map((s, i) => (
        <Float key={i} speed={1 + (i % 3) * 0.4} rotationIntensity={1.4} floatIntensity={1.2}>
          <mesh position={s.pos} scale={s.scale}>
            {s.kind === 0 ? (
              <icosahedronGeometry args={[1, 0]} />
            ) : s.kind === 1 ? (
              <octahedronGeometry args={[1, 0]} />
            ) : (
              <torusGeometry args={[0.8, 0.22, 8, 24]} />
            )}
            <meshStandardMaterial
              color="#4de1ff"
              emissive="#0a6f8f"
              emissiveIntensity={0.6}
              wireframe={s.kind !== 2}
              metalness={0.6}
              roughness={0.3}
              transparent
              opacity={0.55}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

export default function Scene() {
  return (
    <Canvas
      eventSource={typeof document !== "undefined" ? document.body : undefined}
      eventPrefix="client"
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.4, 10], fov: 35 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <fog attach="fog" args={["#03060d", 12, 34]} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 5]} intensity={2.2} />
      <pointLight position={[-6, 2, 3]} intensity={30} color="#3b82f6" />
      <pointLight position={[6, -1, 2]} intensity={20} color="#4de1ff" />

      <Suspense fallback={null}>
        <Environment resolution={256}>
          <Lightformer intensity={3} position={[0, 5, -6]} scale={[12, 2, 1]} color="#ffffff" />
          <Lightformer intensity={2} position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[8, 2, 1]} color="#4de1ff" />
          <Lightformer intensity={1.5} position={[6, 0, 2]} rotation-y={-Math.PI / 2} scale={[8, 2, 1]} color="#8b5cf6" />
          <Lightformer form="ring" intensity={2} position={[0, 0, 8]} scale={4} color="#ffffff" />
        </Environment>

        <Robot />
        <ContactShadows position={[0, -2.58, 0]} opacity={0.5} scale={14} blur={2.6} far={4} color="#4de1ff" />
      </Suspense>

      <Stars radius={60} depth={40} count={2500} factor={3} saturation={0} fade speed={0.6} />
      <Sparkles count={70} scale={[14, 7, 6]} size={2.2} speed={0.35} color="#4de1ff" opacity={0.6} />
      <Debris />
      <Grid />
      <CameraRig />
    </Canvas>
  );
}
