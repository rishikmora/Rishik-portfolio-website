"use client";

import { projects } from "@/lib/data";
import { Canvas, ThreeEvent, useFrame } from "@react-three/fiber";
import { Html, OrbitControls, Sparkles, useVideoTexture } from "@react-three/drei";
import * as React from "react";
import * as THREE from "three";
import * as easing from "maath/easing";
import { useRenderQuality } from "@/hooks/use-render-quality";

type Project = (typeof projects)[number];

function createPlanetTexture(color: string, accent: string) {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const gradient = ctx.createRadialGradient(92, 82, 12, 128, 128, 168);
  gradient.addColorStop(0, "#FFFDF8");
  gradient.addColorStop(0.16, accent);
  gradient.addColorStop(0.46, color);
  gradient.addColorStop(1, "#2B2419");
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

  useFrame(({ clock, pointer }, delta) => {
    if (!group.current || !planet.current) return;
    const orbit = clock.elapsedTime * (0.08 + index * 0.006);
    const base = (index / projects.length) * Math.PI * 2;
    const radius = 1.72 + (index % 3) * 0.56;
    group.current.position.x = Math.cos(base + orbit) * radius + pointer.x * 0.08;
    group.current.position.z = Math.sin(base + orbit) * radius * 0.62;
    group.current.position.y = Math.sin(orbit * 1.7 + index) * 0.45;
    easing.damp3(group.current.scale, selected ? 1.26 : 1, 0.3, delta);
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
              ? "border-primary/70 bg-primary/18 text-foreground shadow-glow"
              : "border-border bg-card/85 text-muted-foreground hover:border-primary/50 hover:text-foreground"
          }`}
          onClick={() => onSelect(index)}
        >
          {project.title}
        </button>
      </Html>
    </group>
  );
}

const CORE_RINGS = [1.34, 1.9, 2.46, 3.02];

function CoreOrb() {
  return (
    <>
      <mesh>
        <sphereGeometry args={[0.36, 48, 48]} />
        <meshPhysicalMaterial
          color="#3A2E1F"
          emissive="#C96442"
          emissiveIntensity={0.7}
          roughness={0.3}
          metalness={0.3}
          clearcoat={1}
        />
      </mesh>
      {CORE_RINGS.map((radius, index) => (
        <mesh key={radius} rotation={[Math.PI / 2, 0, index * 0.25]}>
          <torusGeometry args={[radius, 0.0035, 6, 180]} />
          <meshBasicMaterial color={index % 2 ? "#A99A6B" : "#C96442"} transparent opacity={0.16} />
        </mesh>
      ))}
    </>
  );
}

// Bezeled screen at the scene center that plays a project's demo clip as a
// video texture. Drop clips in public/videos/ and point a project's
// `videoUrl` (src/lib/data.ts) at them to activate this for that project.
function ProjectMonitor({ videoUrl }: { videoUrl: string }) {
  const texture = useVideoTexture(videoUrl, { muted: true, loop: true, start: true, playsInline: true });

  return (
    <group>
      <mesh position={[0, 0, -0.03]}>
        <boxGeometry args={[1.02, 0.68, 0.06]} />
        <meshStandardMaterial color="#3A2E1F" roughness={0.5} metalness={0.4} />
      </mesh>
      <mesh position={[0, 0, 0.01]}>
        <planeGeometry args={[0.92, 0.58]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
      {CORE_RINGS.map((radius, index) => (
        <mesh key={radius} rotation={[Math.PI / 2, 0, index * 0.25]}>
          <torusGeometry args={[radius, 0.0035, 6, 180]} />
          <meshBasicMaterial color={index % 2 ? "#A99A6B" : "#C96442"} transparent opacity={0.16} />
        </mesh>
      ))}
    </group>
  );
}

function ProjectSystem({
  selectedIndex,
  onSelect,
  quality,
}: {
  selectedIndex: number;
  onSelect: (index: number) => void;
  quality: ReturnType<typeof useRenderQuality>;
}) {
  const core = React.useRef<THREE.Group>(null);
  const selectedProject = projects[selectedIndex];
  const showMonitor = Boolean(selectedProject.videoUrl) && quality.videoAllowed;

  useFrame(({ clock }) => {
    if (!core.current) return;
    core.current.rotation.y = clock.elapsedTime * 0.12;
  });

  return (
    <>
      <group ref={core}>
        {showMonitor ? (
          <React.Suspense fallback={<CoreOrb />}>
            <ProjectMonitor key={selectedProject.videoUrl} videoUrl={selectedProject.videoUrl!} />
          </React.Suspense>
        ) : (
          <CoreOrb />
        )}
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
      {quality.effectsEnabled ? (
        <Sparkles
          count={Math.round(96 * quality.particleScale)}
          scale={[7, 4.5, 4.5]}
          size={1.6}
          speed={0.2}
          color="#D9A05B"
          opacity={0.2}
        />
      ) : null}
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
  const quality = useRenderQuality();

  return (
    <div className="h-[540px] w-full min-w-0 sm:h-[680px]" aria-label="Interactive project universe">
      <Canvas
        camera={{ position: [0, 1.4, 7.2], fov: 43 }}
        dpr={quality.dpr}
        frameloop={quality.frameloop}
        gl={{ antialias: quality.antialias, alpha: true, powerPreference: quality.powerPreference }}
      >
        <ambientLight intensity={0.65} />
        <pointLight position={[3.4, 4, 4]} intensity={2.8} color="#C96442" />
        <pointLight position={[-4, -1, 3]} intensity={1.6} color="#A99A6B" />
        <ProjectSystem selectedIndex={selectedIndex} onSelect={onSelect} quality={quality} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={!quality.reducedMotion}
          autoRotateSpeed={0.12}
        />
      </Canvas>
    </div>
  );
}
