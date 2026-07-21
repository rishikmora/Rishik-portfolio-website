"use client";

import { journey } from "@/lib/data";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, Sparkles } from "@react-three/drei";
import * as React from "react";
import * as THREE from "three";
import * as easing from "maath/easing";
import { useRenderQuality } from "@/hooks/use-render-quality";

function TimelineBeacons({ quality }: { quality: ReturnType<typeof useRenderQuality> }) {
  const group = React.useRef<THREE.Group>(null);
  const [scrollProgress, setScrollProgress] = React.useState(0);

  React.useEffect(() => {
    const update = () => {
      const section = document.getElementById("timeline");
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const progress = THREE.MathUtils.clamp((window.innerHeight - rect.top) / (rect.height + window.innerHeight), 0, 1);
      setScrollProgress(progress);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useFrame(({ camera, clock }, delta) => {
    const active = scrollProgress * (journey.length - 1);
    easing.damp3(
      camera.position,
      [Math.sin(active * 0.8) * 1.2, 1.4 + Math.cos(active * 0.6) * 0.38, 5.7 - scrollProgress * 1.4],
      0.4,
      delta,
    );
    camera.lookAt(0, 0, 0);
    if (!group.current) return;
    group.current.rotation.y = clock.elapsedTime * 0.08 + scrollProgress * 1.2;
  });

  return (
    <group ref={group}>
      {journey.map((item, index) => {
        const angle = (index / journey.length) * Math.PI * 2;
        const active = Math.round(scrollProgress * (journey.length - 1)) === index;
        return (
          <group
            key={item.stage}
            position={[Math.cos(angle) * 2.1, (index - 2.5) * 0.16, Math.sin(angle) * 1.34]}
          >
            <mesh>
              <sphereGeometry args={[active ? 0.2 : 0.14, 32, 32]} />
              <meshPhysicalMaterial
                color={active ? "#45F3FF" : "#8B5CF6"}
                emissive={active ? "#45F3FF" : "#8B5CF6"}
                emissiveIntensity={active ? 0.9 : 0.38}
                roughness={0.24}
                metalness={0.3}
              />
            </mesh>
            <mesh>
              <sphereGeometry args={[active ? 0.42 : 0.3, 24, 24]} />
              <meshBasicMaterial color={active ? "#45F3FF" : "#8B5CF6"} transparent opacity={active ? 0.12 : 0.06} />
            </mesh>
            <Html center distanceFactor={8}>
              <span
                className={`rounded-md border px-2 py-1 font-display text-[10px] font-semibold uppercase tracking-[0.14em] backdrop-blur-md ${
                  active ? "border-cyan-200/60 bg-cyan-200/14 text-white" : "border-white/10 bg-black/25 text-white/55"
                }`}
              >
                {item.stage}
              </span>
            </Html>
          </group>
        );
      })}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.1, 0.006, 8, 180]} />
        <meshBasicMaterial color="#45F3FF" transparent opacity={0.14} />
      </mesh>
      {quality.effectsEnabled ? (
        <Sparkles
          count={Math.round(54 * quality.particleScale)}
          scale={[5, 3, 3]}
          size={1.8}
          speed={0.24}
          color="#45F3FF"
          opacity={0.34}
        />
      ) : null}
    </group>
  );
}

export function TimelineOrbitScene() {
  const quality = useRenderQuality();

  return (
    <div className="h-[360px] w-full min-w-0 sm:h-[460px]" aria-label="Scroll driven timeline orbit">
      <Canvas
        camera={{ position: [0, 1.4, 5.7], fov: 45 }}
        dpr={quality.dpr}
        frameloop={quality.frameloop}
        gl={{ antialias: quality.antialias, alpha: true, powerPreference: quality.powerPreference }}
      >
        <ambientLight intensity={0.36} />
        <pointLight position={[3, 3, 3]} intensity={7} color="#45F3FF" />
        <pointLight position={[-3, -1, 2]} intensity={4} color="#8B5CF6" />
        <TimelineBeacons quality={quality} />
      </Canvas>
    </div>
  );
}
