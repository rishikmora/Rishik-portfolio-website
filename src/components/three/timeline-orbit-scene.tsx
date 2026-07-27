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
                color={active ? "#FF4D2E" : "#22E0E8"}
                emissive={active ? "#FF4D2E" : "#22E0E8"}
                emissiveIntensity={active ? 0.6 : 0.24}
                roughness={0.3}
                metalness={0.25}
              />
            </mesh>
            <mesh>
              <sphereGeometry args={[active ? 0.42 : 0.3, 24, 24]} />
              <meshBasicMaterial color={active ? "#FF4D2E" : "#22E0E8"} transparent opacity={active ? 0.14 : 0.07} />
            </mesh>
            <Html center distanceFactor={8}>
              <span
                className={`rounded-md border px-2 py-1 font-display text-[10px] font-semibold uppercase tracking-[0.14em] backdrop-blur-md ${
                  active ? "border-border bg-pop-cyan text-pop-ink shadow-brutal-sm" : "border-border bg-card text-foreground"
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
        <meshBasicMaterial color="#22E0E8" transparent opacity={0.2} />
      </mesh>
      {quality.effectsEnabled ? (
        <Sparkles
          count={Math.round(54 * quality.particleScale)}
          scale={[5, 3, 3]}
          size={1.5}
          speed={0.24}
          color="#FFC53D"
          opacity={0.18}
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
        <ambientLight intensity={0.62} />
        <pointLight position={[3, 3, 3]} intensity={2.2} color="#FF4D2E" />
        <pointLight position={[-3, -1, 2]} intensity={1.2} color="#22E0E8" />
        <TimelineBeacons quality={quality} />
      </Canvas>
    </div>
  );
}
