"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Float, Sparkles } from "@react-three/drei";
import * as React from "react";
import * as THREE from "three";
import * as easing from "maath/easing";
import { useRenderQuality } from "@/hooks/use-render-quality";

function AvatarModel() {
  const group = React.useRef<THREE.Group>(null);
  const chest = React.useRef<THREE.Mesh>(null);
  const { pointer } = useThree();

  useFrame(({ clock }, delta) => {
    if (!group.current) return;
    const breath = Math.sin(clock.elapsedTime * 1.6) * 0.025;
    easing.damp(group.current.rotation, "y", pointer.x * 0.38, 0.28, delta);
    easing.damp(group.current.rotation, "x", -pointer.y * 0.08, 0.28, delta);
    group.current.position.y = Math.sin(clock.elapsedTime * 0.9) * 0.045;
    if (chest.current) chest.current.scale.y = 1 + breath;
  });

  const bodyMaterial = React.useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#8B5CF6",
        emissive: "#123CFF",
        emissiveIntensity: 0.75,
        roughness: 0.18,
        metalness: 0.18,
        transmission: 0.25,
        transparent: true,
        opacity: 0.72,
        clearcoat: 1,
      }),
    [],
  );

  const skinMaterial = React.useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#DFFBFF",
        emissive: "#45F3FF",
        emissiveIntensity: 0.42,
        roughness: 0.24,
        metalness: 0.05,
        transparent: true,
        opacity: 0.9,
      }),
    [],
  );

  return (
    <Float speed={1.3} rotationIntensity={0.14} floatIntensity={0.34}>
      <group ref={group} position={[0, -0.28, 0]}>
        <mesh ref={chest} position={[0, -0.62, 0]} material={bodyMaterial}>
          <capsuleGeometry args={[0.56, 1.16, 18, 38]} />
        </mesh>
        <mesh position={[0, 0.62, 0]} material={skinMaterial}>
          <sphereGeometry args={[0.46, 48, 48]} />
        </mesh>
        <mesh position={[-0.15, 0.66, 0.4]}>
          <sphereGeometry args={[0.035, 16, 16]} />
          <meshBasicMaterial color="#03050C" />
        </mesh>
        <mesh position={[0.15, 0.66, 0.4]}>
          <sphereGeometry args={[0.035, 16, 16]} />
          <meshBasicMaterial color="#03050C" />
        </mesh>
        <mesh position={[0, 0.42, 0.42]} rotation={[0, 0, 0]}>
          <torusGeometry args={[0.2, 0.006, 8, 48, Math.PI]} />
          <meshBasicMaterial color="#45F3FF" transparent opacity={0.62} />
        </mesh>
        <mesh position={[0, -0.08, 0.02]} material={bodyMaterial}>
          <sphereGeometry args={[0.62, 36, 36]} />
        </mesh>
        <mesh position={[-0.66, -0.28, 0]} rotation={[0.2, 0, -0.48]} material={bodyMaterial}>
          <capsuleGeometry args={[0.16, 0.86, 12, 24]} />
        </mesh>
        <mesh position={[0.66, -0.28, 0]} rotation={[0.2, 0, 0.48]} material={bodyMaterial}>
          <capsuleGeometry args={[0.16, 0.86, 12, 24]} />
        </mesh>
        <mesh position={[0, -1.28, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.96, 0.008, 10, 96]} />
          <meshBasicMaterial color="#45F3FF" transparent opacity={0.58} />
        </mesh>
        <mesh position={[0, -0.62, 0.62]} rotation={[0, 0, 0]}>
          <torusGeometry args={[0.42, 0.006, 8, 80]} />
          <meshBasicMaterial color="#FFFFFF" transparent opacity={0.34} />
        </mesh>
      </group>
    </Float>
  );
}

function HologramRings() {
  const group = React.useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!group.current) return;
    group.current.children.forEach((child, index) => {
      child.rotation.z = clock.elapsedTime * (0.15 + index * 0.08);
      child.rotation.x = Math.PI / 2 + Math.sin(clock.elapsedTime * 0.4 + index) * 0.08;
    });
  });

  return (
    <group ref={group} position={[0, -1.3, 0]}>
      {[0.9, 1.22, 1.58].map((radius, index) => (
        <mesh key={radius}>
          <torusGeometry args={[radius, 0.006, 8, 128]} />
          <meshBasicMaterial
            color={index === 1 ? "#8B5CF6" : "#45F3FF"}
            transparent
            opacity={0.38 - index * 0.06}
          />
        </mesh>
      ))}
    </group>
  );
}

export function AvatarHologram() {
  const quality = useRenderQuality();

  return (
    <div className="h-[440px] w-full min-w-0 sm:h-[520px]" aria-label="Interactive holographic avatar">
      <Canvas
        camera={{ position: [0, 0.2, 4.2], fov: 42 }}
        dpr={quality.dpr}
        frameloop={quality.frameloop}
        gl={{ alpha: true, antialias: quality.antialias, powerPreference: quality.powerPreference }}
      >
        <ambientLight intensity={0.38} />
        <spotLight position={[2.8, 4, 3]} angle={0.45} penumbra={0.6} intensity={7} color="#45F3FF" />
        <pointLight position={[-3, 0.5, 2]} intensity={3.2} color="#8B5CF6" />
        <AvatarModel />
        <HologramRings />
        {quality.effectsEnabled ? (
          <>
            <Sparkles
              count={Math.round(58 * quality.particleScale)}
              scale={[3, 3, 3]}
              size={2.1}
              speed={0.24}
              color="#45F3FF"
            />
            <ContactShadows position={[0, -1.78, 0]} opacity={0.26} blur={2.8} scale={4.2} color="#45F3FF" />
          </>
        ) : null}
      </Canvas>
    </div>
  );
}
