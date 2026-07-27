"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Outlines, RoundedBox, Sparkles, Stars } from "@react-three/drei";
import * as React from "react";
import * as THREE from "three";
import * as easing from "maath/easing";
import { inSphere } from "maath/random";
import { useDevice } from "@/hooks/use-device";

function AuroraVeil() {
  const material = React.useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uPointer: { value: new THREE.Vector2(0, 0) },
        },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          varying vec2 vUv;
          uniform float uTime;
          uniform vec2 uPointer;

          void main() {
            vec2 uv = vUv;
            float waveA = sin((uv.x * 7.5) + uTime * 0.32 + uPointer.x * 1.4) * 0.5 + 0.5;
            float waveB = sin((uv.y * 9.0) - uTime * 0.42 + uPointer.y * 1.8) * 0.5 + 0.5;
            float ribbon = smoothstep(0.82, 0.2, abs(uv.y - 0.5 - (waveA - 0.5) * 0.22));
            float pulse = smoothstep(0.95, 0.12, distance(uv, vec2(0.5 + uPointer.x * 0.08, 0.5 + uPointer.y * 0.08)));
            vec3 terracotta = vec3(0.79, 0.39, 0.26);
            vec3 clay = vec3(0.71, 0.32, 0.18);
            vec3 sand = vec3(0.66, 0.60, 0.42);
            vec3 gold = vec3(0.85, 0.63, 0.36);
            vec3 color = mix(clay, terracotta, waveA);
            color = mix(color, sand, waveB * 0.58);
            color = mix(color, gold, smoothstep(0.76, 1.0, uv.x) * 0.22);
            float alpha = (ribbon * 0.07 + pulse * 0.02) * smoothstep(0.0, 0.25, uv.y) * smoothstep(1.0, 0.58, uv.y);
            gl_FragColor = vec4(color, alpha);
          }
        `,
      }),
    [],
  );

  useFrame(({ clock, pointer }) => {
    material.uniforms.uTime.value = clock.elapsedTime;
    material.uniforms.uPointer.value.set(pointer.x, pointer.y);
  });

  return (
    <mesh position={[0, 0, -8]} scale={[18, 10, 1]} material={material}>
      <planeGeometry args={[1, 1, 1, 1]} />
    </mesh>
  );
}

function ParticleField({ count = 1800 }: { count?: number }) {
  const points = React.useRef<THREE.Points>(null);
  const [positions, colors] = React.useMemo(() => {
    // Fill a unit-radius sphere via maath, then push each point out into the
    // same 8–28 shell (squished on Y, offset in Z) the original hand-rolled
    // trig produced.
    const positionArray = new Float32Array(count * 3);
    inSphere(positionArray, { radius: 20 });

    const colorArray = new Float32Array(count * 3);
    const palette = [
      new THREE.Color("#FF4D2E"),
      new THREE.Color("#FF2E93"),
      new THREE.Color("#22E0E8"),
      new THREE.Color("#FFC53D"),
      new THREE.Color("#7A3CF0"),
    ];

    for (let i = 0; i < count; i += 1) {
      const idx = i * 3;
      const x = positionArray[idx];
      const y = positionArray[idx + 1];
      const z = positionArray[idx + 2];
      const length = Math.sqrt(x * x + y * y + z * z) || 1;
      const push = (length + 8) / length;
      positionArray[idx] = x * push;
      positionArray[idx + 1] = y * push * 0.62;
      positionArray[idx + 2] = z * push - 8;

      const color = palette[Math.floor(Math.random() * palette.length)];
      colorArray[idx] = color.r;
      colorArray[idx + 1] = color.g;
      colorArray[idx + 2] = color.b;
    }

    return [positionArray, colorArray];
  }, [count]);

  useFrame(({ clock, pointer }) => {
    if (!points.current) return;
    points.current.rotation.y = clock.elapsedTime * 0.012 + pointer.x * 0.025;
    points.current.rotation.x = pointer.y * 0.018;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        vertexColors
        transparent
        depthWrite={false}
        opacity={0.42}
        size={0.032}
        sizeAttenuation
      />
    </points>
  );
}

function ConstellationWeb() {
  const lines = React.useRef<THREE.LineSegments>(null);
  const geometry = React.useMemo(() => {
    const vertices: number[] = [];
    for (let i = 0; i < 42; i += 1) {
      const x = (Math.random() - 0.5) * 12;
      const y = (Math.random() - 0.5) * 7;
      const z = -3 - Math.random() * 8;
      vertices.push(x, y, z, x + (Math.random() - 0.5) * 1.8, y + (Math.random() - 0.5) * 1.2, z);
    }
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
    return lineGeometry;
  }, []);

  useFrame(({ clock, pointer }) => {
    if (!lines.current) return;
    lines.current.rotation.z = Math.sin(clock.elapsedTime * 0.08) * 0.02;
    lines.current.position.x = pointer.x * 0.12;
    lines.current.position.y = pointer.y * 0.08;
  });

  return (
    <lineSegments ref={lines} geometry={geometry}>
      <lineBasicMaterial transparent opacity={0.1} color="#7A3CF0" />
    </lineSegments>
  );
}

function ShootingStars() {
  const group = React.useRef<THREE.Group>(null);
  const stars = React.useMemo(
    () =>
      Array.from({ length: 8 }, (_, index) => ({
        x: -7 + Math.random() * 14,
        y: 2 + Math.random() * 5,
        z: -2 - Math.random() * 8,
        speed: 0.016 + Math.random() * 0.018,
        delay: index * 1.7,
      })),
    [],
  );

  useFrame(({ clock }) => {
    if (!group.current) return;
    group.current.children.forEach((child, index) => {
      const star = stars[index];
      const progress = ((clock.elapsedTime * star.speed + star.delay) % 1) * 18;
      child.position.set(star.x + progress, star.y - progress * 0.36, star.z);
      child.visible = progress > 0.6 && progress < 15.5;
    });
  });

  return (
    <group ref={group}>
      {stars.map((star, index) => (
        <mesh key={`${star.x}-${index}`} rotation={[0, 0, -0.42]}>
          <boxGeometry args={[1.05, 0.012, 0.012]} />
          <meshBasicMaterial color="#FFC53D" transparent opacity={0.4} />
        </mesh>
      ))}
    </group>
  );
}

function OrbitingSatellites({ count = 5 }: { count?: number }) {
  const group = React.useRef<THREE.Group>(null);
  const satellites = React.useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        radius: 4.5 + i * 1.6,
        speed: 0.12 - i * 0.014,
        tilt: (i / Math.max(count, 1)) * Math.PI,
        phase: i * 1.3,
        size: 0.04 + (i % 2) * 0.02,
        color: i % 2 === 0 ? "#FF4D2E" : "#22E0E8",
      })),
    [count],
  );

  useFrame(({ clock }) => {
    if (!group.current) return;
    group.current.children.forEach((child, i) => {
      const sat = satellites[i];
      const t = clock.elapsedTime * sat.speed + sat.phase;
      child.position.set(
        Math.cos(t) * sat.radius,
        Math.sin(t) * sat.radius * Math.sin(sat.tilt) * 0.5,
        Math.sin(t) * sat.radius * Math.cos(sat.tilt) - 6,
      );
    });
  });

  return (
    <group ref={group}>
      {satellites.map((sat, i) => (
        <mesh key={i}>
          <octahedronGeometry args={[sat.size, 0]} />
          <meshBasicMaterial color={sat.color} transparent opacity={0.5} />
        </mesh>
      ))}
    </group>
  );
}

// Chunky candy solids with thick ink outlines — the 3D counterpart to the
// neo-brutalist surfaces in the DOM. Toon shading keeps them friendly and flat
// rather than glossy, and inverted-hull Outlines give a real cartoon edge that
// (unlike line width) renders consistently across platforms.
const CHUNKY_SHAPES = [
  { kind: "box", position: [-4.6, 1.9, -4.4], scale: 0.62, color: "#C7FF3D", speed: 1.1 },
  { kind: "torus", position: [4.9, 2.3, -5.2], scale: 0.58, color: "#22E0E8", speed: 1.4 },
  { kind: "ico", position: [-5.4, -1.9, -5.8], scale: 0.66, color: "#FF2E93", speed: 0.9 },
  { kind: "cone", position: [5.3, -2.2, -4.8], scale: 0.6, color: "#FFC53D", speed: 1.25 },
  { kind: "knot", position: [-1.9, 3.1, -7.2], scale: 0.42, color: "#7A3CF0", speed: 1.55 },
  { kind: "capsule", position: [2.4, -3.2, -6.4], scale: 0.5, color: "#FF4D2E", speed: 1.05 },
  { kind: "octa", position: [0.4, 3.6, -8.4], scale: 0.54, color: "#FF8A3D", speed: 1.35 },
] as const;

function ChunkyShape({
  shape,
  reducedMotion,
}: {
  shape: (typeof CHUNKY_SHAPES)[number];
  reducedMotion: boolean;
}) {
  const mesh = React.useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!mesh.current || reducedMotion) return;
    const t = clock.elapsedTime * 0.24 * shape.speed;
    mesh.current.rotation.x = t;
    mesh.current.rotation.y = t * 0.8;
  });

  const geometry = () => {
    switch (shape.kind) {
      case "torus":
        return <torusGeometry args={[0.7, 0.3, 20, 36]} />;
      case "ico":
        return <icosahedronGeometry args={[0.8, 0]} />;
      case "cone":
        return <coneGeometry args={[0.7, 1.2, 7]} />;
      case "knot":
        return <torusKnotGeometry args={[0.6, 0.22, 72, 12]} />;
      case "capsule":
        return <capsuleGeometry args={[0.42, 0.7, 6, 14]} />;
      case "octa":
        return <octahedronGeometry args={[0.85, 0]} />;
      default:
        return null;
    }
  };

  const material = (
    <meshToonMaterial color={shape.color} transparent opacity={0.92} />
  );
  const outline = <Outlines thickness={0.05} color="#14110D" />;

  return (
    <Float
      speed={reducedMotion ? 0 : 1.5 * shape.speed}
      rotationIntensity={reducedMotion ? 0 : 0.5}
      floatIntensity={reducedMotion ? 0 : 1.1}
      position={shape.position as unknown as [number, number, number]}
    >
      {/* RoundedBox needs its own element, so boxes take a separate branch. */}
      {shape.kind === "box" ? (
        <RoundedBox ref={mesh} args={[1.2, 1.2, 1.2]} radius={0.18} smoothness={4} scale={shape.scale}>
          {material}
          {outline}
        </RoundedBox>
      ) : (
        <mesh ref={mesh} scale={shape.scale}>
          {geometry()}
          {material}
          {outline}
        </mesh>
      )}
    </Float>
  );
}

function ChunkyShapes({ count, reducedMotion }: { count: number; reducedMotion: boolean }) {
  return (
    <group>
      {CHUNKY_SHAPES.slice(0, count).map((shape) => (
        <ChunkyShape key={shape.kind} shape={shape} reducedMotion={reducedMotion} />
      ))}
    </group>
  );
}

function EnergyPulses() {
  const rings = React.useRef<THREE.Group>(null);
  const data = React.useMemo(
    () => Array.from({ length: 3 }, (_, i) => ({ delay: i * 2.2, color: i === 1 ? "#22E0E8" : "#FF4D2E" })),
    [],
  );

  useFrame(({ clock }) => {
    if (!rings.current) return;
    rings.current.children.forEach((child, i) => {
      const cycle = ((clock.elapsedTime + data[i].delay) % 6.6) / 6.6;
      const scale = 0.5 + cycle * 6;
      child.scale.setScalar(scale);
      const mat = (child as THREE.Mesh).material as THREE.MeshBasicMaterial;
      mat.opacity = Math.max(0, 0.16 * (1 - cycle));
    });
  });

  return (
    <group ref={rings} position={[0, 0, -7]} rotation={[Math.PI / 2, 0, 0]}>
      {data.map((d, i) => (
        <mesh key={i}>
          <torusGeometry args={[1, 0.012, 8, 80]} />
          <meshBasicMaterial color={d.color} transparent opacity={0.15} />
        </mesh>
      ))}
    </group>
  );
}

function CameraRig() {
  const { camera, pointer } = useThree();
  const lastScroll = React.useRef(0);
  const velocity = React.useRef(0);

  useFrame(({ clock }, frameDelta) => {
    const doc = document.documentElement;
    const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 1);
    const scrollY = window.scrollY;
    const progress = scrollY / maxScroll;

    // Track scroll velocity for a subtle cinematic camera roll ("banking").
    const scrollDelta = scrollY - lastScroll.current;
    lastScroll.current = scrollY;
    easing.damp(velocity, "current", scrollDelta, 0.15, frameDelta);

    const targetX = pointer.x * 0.72;
    const targetY = pointer.y * 0.42 + Math.sin(clock.elapsedTime * 0.18) * 0.08;
    // Camera flies "inward" through space as you descend, then settles.
    const targetZ = 6.2 - progress * 3.4 + Math.sin(progress * Math.PI) * 0.6;

    easing.damp(camera.position, "x", targetX, 0.35, frameDelta);
    easing.damp(camera.position, "y", targetY, 0.35, frameDelta);
    easing.damp(camera.position, "z", targetZ, 0.5, frameDelta);

    // Gentle roll proportional to scroll velocity — feels like a craft turning.
    const targetRoll = THREE.MathUtils.clamp(velocity.current * 0.0012, -0.05, 0.05);
    easing.damp(camera.rotation, "z", targetRoll, 0.28, frameDelta);

    camera.lookAt(pointer.x * 0.28, pointer.y * 0.18, -3.2);
  });

  return null;
}

export function UniverseScene() {
  const { tier, isMobile, reducedMotion } = useDevice();

  // Scale scene complexity to the device so phones stay smooth and cool.
  const settings = React.useMemo(() => {
    switch (tier) {
      case "low":
        return {
          particles: 320,
          sparkles: 14,
          stars: 200,
          satellites: 3,
          chunkyShapes: 3,
          showAurora: false,
          showPulses: false,
          dpr: [1, 1.3] as [number, number],
          fov: 62,
        };
      case "mid":
        return {
          particles: 560,
          sparkles: 24,
          stars: 340,
          satellites: 4,
          chunkyShapes: 5,
          showAurora: true,
          showPulses: true,
          dpr: [1, 1.5] as [number, number],
          fov: 58,
        };
      default:
        return {
          particles: 1000,
          sparkles: 40,
          stars: 550,
          satellites: 5,
          chunkyShapes: 7,
          showAurora: true,
          showPulses: true,
          dpr: [1, 1.8] as [number, number],
          fov: 55,
        };
    }
  }, [tier]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, isMobile ? 7 : 6.2], fov: settings.fov }}
        dpr={settings.dpr}
        // On reduced-motion, render on demand so the scene is near-static and cheap.
        frameloop={reducedMotion ? "demand" : "always"}
        gl={{
          antialias: tier !== "low",
          alpha: true,
          powerPreference: tier === "low" ? "low-power" : "high-performance",
        }}
      >
        <color attach="background" args={["#FFF3D6"]} />
        <fog attach="fog" args={["#FFF3D6", 7, 26]} />
        <ambientLight intensity={0.62} />
        <pointLight position={[3, 3, 4]} intensity={1.4} color="#FF4D2E" />
        <pointLight position={[-4, -2, 3]} intensity={1} color="#22E0E8" />
        {settings.showAurora ? <AuroraVeil /> : null}
        <ParticleField count={settings.particles} />
        <ConstellationWeb />
        {!reducedMotion ? <ShootingStars /> : null}
        <OrbitingSatellites count={settings.satellites} />
        <ChunkyShapes count={settings.chunkyShapes} reducedMotion={reducedMotion} />
        {settings.showPulses && !reducedMotion ? <EnergyPulses /> : null}
        <Sparkles
          count={settings.sparkles}
          scale={[12, 6, 8]}
          size={1.8}
          speed={reducedMotion ? 0 : 0.22}
          color="#FFC53D"
          opacity={0.2}
        />
        <Stars
          radius={48}
          depth={18}
          count={settings.stars}
          factor={1.4}
          saturation={0}
          fade
          speed={reducedMotion ? 0 : 0.18}
        />
        {!reducedMotion ? <CameraRig /> : null}
      </Canvas>
    </div>
  );
}
