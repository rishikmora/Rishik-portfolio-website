"use client";

import { skills } from "@/lib/data";
import { Canvas, ThreeEvent, useFrame } from "@react-three/fiber";
import { Html, OrbitControls, Sparkles } from "@react-three/drei";
import * as React from "react";
import * as THREE from "three";
import * as easing from "maath/easing";
import { useRenderQuality } from "@/hooks/use-render-quality";

type Skill = (typeof skills)[number];

function OrbitPath({ radius }: { radius: number }) {
  return (
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[radius, 0.004, 6, 160]} />
      <meshBasicMaterial color="#A99A6B" transparent opacity={0.22} />
    </mesh>
  );
}

function SkillNode({
  skill,
  index,
  total,
  selected,
  onSelect,
}: {
  skill: Skill;
  index: number;
  total: number;
  selected: boolean;
  onSelect: (skill: Skill) => void;
}) {
  const group = React.useRef<THREE.Group>(null);
  const material = React.useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: skill.color,
        emissive: skill.color,
        emissiveIntensity: 0.46,
        roughness: 0.26,
        metalness: 0.35,
        clearcoat: 1,
      }),
    [skill.color],
  );

  useFrame(({ clock, pointer }, delta) => {
    if (!group.current) return;
    const t = clock.elapsedTime * (0.16 + index * 0.012);
    const baseAngle = (index / total) * Math.PI * 2;
    const radius = 1.32 + (index % 4) * 0.46;
    group.current.position.x = Math.cos(baseAngle + t) * radius + pointer.x * 0.08;
    group.current.position.z = Math.sin(baseAngle + t) * radius * 0.68;
    group.current.position.y = Math.sin(t * 1.8 + index) * 0.46 + pointer.y * 0.06;
    group.current.rotation.x += 0.008;
    group.current.rotation.y += 0.012;
    easing.damp3(group.current.scale, selected ? 1.28 : 1, 0.25, delta);
  });

  const stopAndSelect = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    onSelect(skill);
  };

  return (
    <group ref={group} onClick={stopAndSelect} onPointerOver={(event) => event.stopPropagation()}>
      <mesh material={material}>
        <icosahedronGeometry args={[0.2 + skill.level / 900, 2]} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.35, 32, 32]} />
        <meshBasicMaterial color={skill.color} transparent opacity={selected ? 0.16 : 0.08} />
      </mesh>
      <Html center distanceFactor={7.4} zIndexRange={[20, 0]}>
        <button
          type="button"
          className={`hidden rounded-md border px-2.5 py-1 font-display text-[10px] font-semibold uppercase tracking-[0.14em] backdrop-blur-md transition sm:block ${
            selected
              ? "border-primary/70 bg-primary/18 text-foreground shadow-glow"
              : "border-border bg-card/80 text-muted-foreground hover:border-primary/50 hover:text-foreground"
          }`}
          onClick={() => onSelect(skill)}
        >
          {skill.name}
        </button>
      </Html>
    </group>
  );
}

function SkillGalaxy({
  selectedSkill,
  onSelect,
  quality,
}: {
  selectedSkill: Skill;
  onSelect: (skill: Skill) => void;
  quality: ReturnType<typeof useRenderQuality>;
}) {
  const core = React.useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!core.current) return;
    core.current.rotation.y = clock.elapsedTime * 0.18;
    core.current.rotation.x = Math.sin(clock.elapsedTime * 0.22) * 0.08;
  });

  return (
    <>
      <group ref={core}>
        <mesh>
          <sphereGeometry args={[0.4, 48, 48]} />
          <meshPhysicalMaterial
            color="#3A2E1F"
            emissive="#C96442"
            emissiveIntensity={0.7}
            roughness={0.3}
            metalness={0.3}
            clearcoat={1}
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.72, 48, 48]} />
          <meshBasicMaterial color="#C96442" transparent opacity={0.07} />
        </mesh>
        {[1.32, 1.78, 2.24, 2.7].map((radius) => (
          <OrbitPath key={radius} radius={radius} />
        ))}
      </group>
      {skills.map((skill, index) => (
        <SkillNode
          key={skill.name}
          skill={skill}
          index={index}
          total={skills.length}
          selected={selectedSkill.name === skill.name}
          onSelect={onSelect}
        />
      ))}
      {quality.effectsEnabled ? (
        <Sparkles
          count={Math.round(72 * quality.particleScale)}
          scale={[6, 4, 4]}
          size={1.6}
          speed={0.25}
          color="#D9A05B"
          opacity={0.22}
        />
      ) : null}
    </>
  );
}

export function SkillsGalaxyScene({
  selectedSkill,
  onSelect,
}: {
  selectedSkill: Skill;
  onSelect: (skill: Skill) => void;
}) {
  const quality = useRenderQuality();

  return (
    <div className="h-[520px] w-full min-w-0 sm:h-[640px]" aria-label="Interactive floating skill galaxy">
      <Canvas
        camera={{ position: [0, 1.1, 6.45], fov: 46 }}
        dpr={quality.dpr}
        frameloop={quality.frameloop}
        gl={{ antialias: quality.antialias, alpha: true, powerPreference: quality.powerPreference }}
      >
        <ambientLight intensity={0.6} />
        <pointLight position={[2.6, 3, 3]} intensity={2.6} color="#C96442" />
        <pointLight position={[-3, -1, 2]} intensity={1.4} color="#A99A6B" />
        <SkillGalaxy selectedSkill={selectedSkill} onSelect={onSelect} quality={quality} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={!quality.reducedMotion}
          autoRotateSpeed={0.18}
        />
      </Canvas>
    </div>
  );
}
