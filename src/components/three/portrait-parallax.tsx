"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import * as React from "react";
import * as THREE from "three";
import * as easing from "maath/easing";
import { useRenderQuality } from "@/hooks/use-render-quality";

// Drop the real photo here — everything else picks it up automatically.
// Falls back to a soft placeholder card until the file exists.
const PHOTO_SRC = "/portrait.jpg";

const CARD_WIDTH = 1.7;
const CARD_HEIGHT = 2.15;

function roundedRectPath(ctx: CanvasRenderingContext2D, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(r, 0);
  ctx.arcTo(w, 0, w, h, r);
  ctx.arcTo(w, h, 0, h, r);
  ctx.arcTo(0, h, 0, 0, r);
  ctx.arcTo(0, 0, w, 0, r);
  ctx.closePath();
}

function buildPlaceholderTexture(): THREE.CanvasTexture {
  const size = 768;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = Math.round(size * (CARD_HEIGHT / CARD_WIDTH));
  const ctx = canvas.getContext("2d")!;
  roundedRectPath(ctx, canvas.width, canvas.height, size * 0.08);
  ctx.clip();

  const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  gradient.addColorStop(0, "#EFE6D6");
  gradient.addColorStop(1, "#D9C7A8");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "rgba(201, 100, 66, 0.82)";
  ctx.font = `600 ${size * 0.22}px serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("RM", canvas.width / 2, canvas.height / 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function buildPhotoTexture(image: HTMLImageElement): THREE.CanvasTexture {
  const size = 768;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = Math.round(size * (CARD_HEIGHT / CARD_WIDTH));
  const ctx = canvas.getContext("2d")!;
  roundedRectPath(ctx, canvas.width, canvas.height, size * 0.08);
  ctx.clip();

  // Cover-fit the source photo into the rounded frame.
  const scale = Math.max(canvas.width / image.width, canvas.height / image.height);
  const drawWidth = image.width * scale;
  const drawHeight = image.height * scale;
  ctx.drawImage(image, (canvas.width - drawWidth) / 2, (canvas.height - drawHeight) / 2, drawWidth, drawHeight);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function TiltCard({ texture }: { texture: THREE.CanvasTexture }) {
  const group = React.useRef<THREE.Group>(null);

  useFrame(({ clock, pointer }, delta) => {
    if (!group.current) return;
    easing.damp(group.current.rotation, "y", pointer.x * 0.32, 0.3, delta);
    easing.damp(group.current.rotation, "x", -pointer.y * 0.22, 0.3, delta);
    group.current.position.y = Math.sin(clock.elapsedTime * 0.7) * 0.05;
  });

  return (
    <group ref={group}>
      <mesh position={[0, 0, -0.03]}>
        <planeGeometry args={[CARD_WIDTH * 1.03, CARD_HEIGHT * 1.03]} />
        <meshBasicMaterial color="#28241D" transparent opacity={0.1} />
      </mesh>
      <mesh>
        <planeGeometry args={[CARD_WIDTH, CARD_HEIGHT]} />
        <meshStandardMaterial map={texture} roughness={0.55} metalness={0.04} transparent />
      </mesh>
    </group>
  );
}

function PlaceholderCard() {
  const texture = React.useMemo(() => buildPlaceholderTexture(), []);
  return <TiltCard texture={texture} />;
}

// Loads the photo manually (rather than drei's useTexture) so a missing
// file falls back to the placeholder instead of throwing during render.
function PhotoCard({ src }: { src: string }) {
  const [texture, setTexture] = React.useState<THREE.CanvasTexture | null>(null);
  const [failed, setFailed] = React.useState(false);

  React.useEffect(() => {
    let cancelled = false;
    const image = new window.Image();
    image.onload = () => {
      if (!cancelled) setTexture(buildPhotoTexture(image));
    };
    image.onerror = () => {
      if (!cancelled) setFailed(true);
    };
    image.src = src;
    return () => {
      cancelled = true;
    };
  }, [src]);

  if (failed || !texture) return <PlaceholderCard />;
  return <TiltCard texture={texture} />;
}

export function PortraitParallax({ className }: { className?: string }) {
  const quality = useRenderQuality();

  return (
    <div
      className={className ?? "h-[420px] w-full min-w-0 sm:h-[520px]"}
      aria-label="Portrait of Rishik Mora"
    >
      <Canvas
        camera={{ position: [0, 0, 3.4], fov: 38 }}
        dpr={quality.dpr}
        frameloop={quality.frameloop}
        gl={{ antialias: quality.antialias, alpha: true, powerPreference: quality.powerPreference }}
      >
        <ambientLight intensity={0.75} />
        <pointLight position={[2.2, 2, 2.5]} intensity={3} color="#C96442" />
        <pointLight position={[-2.4, -1.2, 1.6]} intensity={1.4} color="#A99A6B" />
        <PhotoCard src={PHOTO_SRC} />
        {quality.effectsEnabled ? (
          <ContactShadows position={[0, -1.4, 0]} opacity={0.2} blur={2.6} scale={4} color="#28241D" />
        ) : null}
      </Canvas>
    </div>
  );
}
