"use client";

import { projects } from "@/lib/data";
import { Canvas, ThreeEvent, useFrame } from "@react-three/fiber";
import { Html, OrbitControls, Sparkles } from "@react-three/drei";
import * as React from "react";
import * as THREE from "three";

type Project = (typeof projects)[number];

function createPlanetTexture(color: string, accent: string) {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const gradient = ctx.createRadialGradient(92, 82, 12, 128, 128, 168);
  gradient.addColorStop(0, "#FFFFFF");
  gradient.addColorStop(0.16, accent);
  gradient.addColorStop(0.46, color);
  gradient.addColorStop(1, "#040712");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 256, 256);

  for (let y = 0; y < 256; y += 8) {
    ctx.globalAlpha = 0.12 + Math.random() * 0.1;
    ctx.strokeStyle = y % 16 === 0 ? accent : color;
    ctx.lineWidth = 2 + Math.random() * 3;
    ctx.beginPath();
    ctx.moveTo(0, y + Math.sin(y) * 8);
    for (let x = 0; x <= 256; x += 16) {
      ctx.lineTo(x, y + Math.sin(x * 0.04 + y * 0.08) * 9);
    }
    ctx.stroke();
  }

  ctx.globalAlpha = 0.22;
  ctx.fillStyle = "#FFFFFF";
  for (let i = 0; i < 26; i += 1) {
    ctx.beginPath();
    ctx.arc(Math.random() * 256, Math.random() * 256, Math.random() * 2.2 + 0.8, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

function Planet({
  project,
  index,
  selected,
  onSelect,
}: {
  project: Project;
  index: number;
  selected: boolean;
  onSelect: (index: number) => void;
}) {
  const group = React.useRef<THREE.Group>(null);
  const planet = React.useRef<THREE.Mesh>(null);
  const texture = React.useMemo(() => createPlanetTexture(project.color, project.accent), [project.accent, project.color]);

  useFrame(({ clock, pointer }) => {
    if (!group.current || !planet.current) return;
    const orbit = clock.elapsedTime * (0.08 + index * 0.006);
    const base = (index / projects.length) * Math.PI * 2;
    const radius = 1.72 + (index % 3) * 0.56;
    group.current.position.x = Math.cos(base + orbit) * radius + pointer.x * 0.08;
    group.current.position.z = Math.sin(base + orbit) * radius * 0.62;
    group.current.position.y = Math.sin(orbit * 1.7 + index) * 0.45;
    group.current.scale.setScalar(THREE.MathUtils.lerp(group.current.scale.x, selected ? 1.26 : 1, 0.05));
    planet.current.rotation.y += 0.01 + index * 0.001;
    planet.current.rotation.x = Math.sin(clock.elapsedTime * 0.2 + index) * 0.08;
  });

  const select = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    onSelect(index);
  };

  return (
    <group ref={group} onClick={select} onPointerOver={(event) => event.stopPropagation()}>
      <mesh ref={planet}>
        <sphereGeometry args={[0.46, 64, 64]} />
        <meshPhysicalMaterial
          map={texture ?? undefined}
          color={project.color}
          emissive={project.accent}
          emissiveIntensity={0.2}
          roughness={0.32}
          metalness={0.22}
          clearcoat={0.8}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2.6, 0, Math.PI / 7]}>
        <torusGeometry args={[0.68, 0.01, 8, 128]} />
        <meshBasicMaterial color={project.accent} transparent opacity={selected ? 0.72 : 0.34} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.7, 32, 32]} />
        <meshBasicMaterial color={project.color} transparent opacity={selected ? 0.1 : 0.045} />
      </mesh>
      <Html center distanceFactor={7.6} zIndexRange={[20, 0]}>
        <button
          type="button"
          className={`hidden min-w-[8rem] rounded-md border px-2.5 py-1.5 text-center font-display text-[10px] font-semibold uppercase tracking-[0.12em] backdrop-blur-md transition sm:block ${
            selected
              ? "border-cyan-200/70 bg-cyan-200/18 text-white shadow-glow"
              : "border-white/14 bg-black/35 text-white/72 hover:border-cyan-200/50 hover:text-white"
          }`}
          onClick={() => onSelect(index)}
        >
          {project.title}
        </button>
      </Html>
    </group>
  );
}

function ProjectSystem({
  selectedIndex,
  onSelect,
}: {
  selectedIndex: number;
  onSelect: (index: number) => void;
}) {
  const core = React.useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!core.current) return;
    core.current.rotation.y = clock.elapsedTime * 0.12;
  });

  return (
    <>
      <group ref={core}>
        <mesh>
          <sphereGeometry args={[0.36, 48, 48]} />
          <meshPhysicalMaterial
            color="#0B1222"
            emissive="#45F3FF"
            emissiveIntensity={1.2}
            roughness={0.18}
            metalness={0.35}
            clearcoat={1}
          />
        </mesh>
        {[1.34, 1.9, 2.46, 3.02].map((radius, index) => (
          <mesh key={radius} rotation={[Math.PI / 2, 0, index * 0.25]}>
            <torusGeometry args={[radius, 0.0035, 6, 180]} />
            <meshBasicMaterial color={index % 2 ? "#8B5CF6" : "#45F3FF"} transparent opacity={0.12} />
          </mesh>
        ))}
      </group>
      {projects.map((project, index) => (
        <Planet
          key={project.title}
          project={project}
          index={index}
          selected={selectedIndex === index}
          onSelect={onSelect}
        />
      ))}
      <Sparkles count={96} scale={[7, 4.5, 4.5]} size={2} speed={0.2} color="#45F3FF" opacity={0.38} />
    </>
  );
}

export function ProjectUniverseScene({
  selectedIndex,
  onSelect,
}: {
  selectedIndex: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="h-[540px] w-full min-w-0 sm:h-[680px]" aria-label="Interactive project universe">
      <Canvas
        camera={{ position: [0, 1.4, 7.2], fov: 43 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.38} />
        <pointLight position={[3.4, 4, 4]} intensity={9} color="#45F3FF" />
        <pointLight position={[-4, -1, 3]} intensity={5} color="#8B5CF6" />
        <ProjectSystem selectedIndex={selectedIndex} onSelect={onSelect} />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.12} />
      </Canvas>
    </div>
  );
}
