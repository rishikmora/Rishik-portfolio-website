"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Sparkles, Stars } from "@react-three/drei";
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
            vec3 cyan = vec3(0.27, 0.95, 1.0);
            vec3 blue = vec3(0.0, 0.43, 1.0);
            vec3 violet = vec3(0.55, 0.36, 0.96);
            vec3 amber = vec3(1.0, 0.72, 0.42);
            vec3 color = mix(blue, cyan, waveA);
            color = mix(color, violet, waveB * 0.58);
            color = mix(color, amber, smoothstep(0.76, 1.0, uv.x) * 0.22);
            float alpha = (ribbon * 0.16 + pulse * 0.045) * smoothstep(0.0, 0.25, uv.y) * smoothstep(1.0, 0.58, uv.y);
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
      new THREE.Color("#45F3FF"),
      new THREE.Color("#009DFF"),
      new THREE.Color("#8B5CF6"),
      new THREE.Color("#FFB86B"),
      new THREE.Color("#FFFFFF"),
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
        opacity={0.74}
        size={0.035}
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
      <lineBasicMaterial transparent opacity={0.18} color="#45F3FF" />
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
          <meshBasicMaterial color="#BDFBFF" transparent opacity={0.7} />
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
        color: i % 2 === 0 ? "#45F3FF" : "#8B5CF6",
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
          <meshBasicMaterial color={sat.color} transparent opacity={0.85} />
        </mesh>
      ))}
    </group>
  );
}

function EnergyPulses() {
  const rings = React.useRef<THREE.Group>(null);
  const data = React.useMemo(
    () => Array.from({ length: 3 }, (_, i) => ({ delay: i * 2.2, color: i === 1 ? "#8B5CF6" : "#45F3FF" })),
    [],
  );

  useFrame(({ clock }) => {
    if (!rings.current) return;
    rings.current.children.forEach((child, i) => {
      const cycle = ((clock.elapsedTime + data[i].delay) % 6.6) / 6.6;
      const scale = 0.5 + cycle * 6;
      child.scale.setScalar(scale);
      const mat = (child as THREE.Mesh).material as THREE.MeshBasicMaterial;
      mat.opacity = Math.max(0, 0.32 * (1 - cycle));
    });
  });

  return (
    <group ref={rings} position={[0, 0, -7]} rotation={[Math.PI / 2, 0, 0]}>
      {data.map((d, i) => (
        <mesh key={i}>
          <torusGeometry args={[1, 0.012, 8, 80]} />
          <meshBasicMaterial color={d.color} transparent opacity={0.3} />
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
          particles: 500,
          sparkles: 24,
          stars: 320,
          satellites: 3,
          showAurora: false,
          showPulses: false,
          dpr: [1, 1.3] as [number, number],
          fov: 62,
        };
      case "mid":
        return {
          particles: 950,
          sparkles: 45,
          stars: 550,
          satellites: 4,
          showAurora: true,
          showPulses: true,
          dpr: [1, 1.5] as [number, number],
          fov: 58,
        };
      default:
        return {
          particles: 1800,
          sparkles: 80,
          stars: 900,
          satellites: 5,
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
        <color attach="background" args={["#03050C"]} />
        <fog attach="fog" args={["#03050C", 7, 28]} />
        <ambientLight intensity={0.32} />
        <pointLight position={[3, 3, 4]} intensity={4} color="#45F3FF" />
        <pointLight position={[-4, -2, 3]} intensity={2.6} color="#8B5CF6" />
        {settings.showAurora ? <AuroraVeil /> : null}
        <ParticleField count={settings.particles} />
        <ConstellationWeb />
        {!reducedMotion ? <ShootingStars /> : null}
        <OrbitingSatellites count={settings.satellites} />
        {settings.showPulses && !reducedMotion ? <EnergyPulses /> : null}
        <Sparkles
          count={settings.sparkles}
          scale={[12, 6, 8]}
          size={2.2}
          speed={reducedMotion ? 0 : 0.22}
          color="#45F3FF"
          opacity={0.35}
        />
        <Stars
          radius={48}
          depth={18}
          count={settings.stars}
          factor={2.2}
          saturation={0}
          fade
          speed={reducedMotion ? 0 : 0.18}
        />
        {!reducedMotion ? <CameraRig /> : null}
      </Canvas>
    </div>
  );
}
