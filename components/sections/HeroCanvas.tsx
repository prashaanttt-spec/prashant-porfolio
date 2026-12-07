"use client";

import React, { Component, useMemo, useRef, useSyncExternalStore } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

interface SceneProps {
  isMobile: boolean;
  reducedMotion: boolean;
}

function mulberry32(seed: number) {
  let a = seed;
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function SubtleAuraScene({ isMobile, reducedMotion }: SceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const pointsRef = useRef<THREE.Points>(null);

  const particleCount = isMobile ? 140 : 420;

  const { positions, colors } = useMemo(() => {
    const rand = mulberry32(202608);
    const pos = new Float32Array(particleCount * 3);
    const col = new Float32Array(particleCount * 3);
    const palette = [
      new THREE.Color("#C6FF3D"),
      new THREE.Color("#7B5CFF"),
      new THREE.Color("#FF5C7A"),
      new THREE.Color("#F4F1EA"),
    ];

    for (let i = 0; i < particleCount; i++) {
      const r = 3.5 + rand() * 6.5;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.72;
      pos[i * 3 + 2] = r * Math.cos(phi) - 2.2;

      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return { positions: pos, colors: col };
  }, [particleCount]);

  useFrame((state, delta) => {
    if (reducedMotion) return;

    const targetX = state.pointer.x * (isMobile ? 0.12 : 0.32);
    const targetY = state.pointer.y * (isMobile ? 0.1 : 0.25);

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetX,
        0.04
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -targetY,
        0.04
      );
    }

    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.025;
    }
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.55} />
      <pointLight position={[4, 3, 4]} intensity={1.8} color="#C6FF3D" />
      <pointLight position={[-4, -2, 3]} intensity={1.9} color="#7B5CFF" />
      <pointLight position={[0, -4, 1]} intensity={1.1} color="#FF5C7A" />

      {/* Subtle background floating ultraviolet orb */}
      <Float
        speed={reducedMotion ? 0 : 1.5}
        rotationIntensity={reducedMotion ? 0 : 0.3}
        floatIntensity={reducedMotion ? 0 : 0.5}
      >
        <mesh position={[isMobile ? -1.4 : -3.4, isMobile ? 1.7 : 1.4, -2.8]}>
          <sphereGeometry args={[isMobile ? 0.3 : 0.5, 24, 24]} />
          <meshStandardMaterial
            color="#7B5CFF"
            emissive="#7B5CFF"
            emissiveIntensity={0.45}
            roughness={0.25}
            metalness={0.55}
            transparent
            opacity={0.55}
          />
        </mesh>
      </Float>

      {/* Subtle lime wireframe orb far right */}
      <Float
        speed={reducedMotion ? 0 : 1.3}
        rotationIntensity={reducedMotion ? 0 : 0.35}
        floatIntensity={reducedMotion ? 0 : 0.45}
      >
        <mesh position={[isMobile ? 1.4 : 3.2, isMobile ? -1.7 : -1.3, -2.6]}>
          <icosahedronGeometry args={[isMobile ? 0.32 : 0.52, 2]} />
          <meshStandardMaterial
            color="#0B0A10"
            emissive="#C6FF3D"
            emissiveIntensity={0.35}
            wireframe
            transparent
            opacity={0.45}
          />
        </mesh>
      </Float>

      {/* Coral accent micro-orb on desktop */}
      {!isMobile ? (
        <Float
          speed={reducedMotion ? 0 : 1.8}
          rotationIntensity={0}
          floatIntensity={reducedMotion ? 0 : 0.5}
        >
          <mesh position={[-2.2, -1.7, -2.2]}>
            <sphereGeometry args={[0.22, 18, 18]} />
            <meshStandardMaterial
              color="#FF5C7A"
              emissive="#FF5C7A"
              emissiveIntensity={0.5}
              transparent
              opacity={0.55}
            />
          </mesh>
        </Float>
      ) : null}

      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={isMobile ? 0.04 : 0.032}
          vertexColors
          transparent
          opacity={0.75}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      {!isMobile && !reducedMotion ? (
        <Sparkles
          count={26}
          scale={[9, 5, 4]}
          size={2}
          speed={0.25}
          color="#C6FF3D"
          opacity={0.45}
        />
      ) : null}
    </group>
  );
}

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function StaticAuraFallback() {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      <div className="absolute right-[10%] top-[20%] h-72 w-72 rounded-full bg-[#C6FF3D]/10 blur-3xl" />
      <div className="absolute bottom-[18%] left-[12%] h-72 w-72 rounded-full bg-[#7B5CFF]/18 blur-3xl" />
    </div>
  );
}

function subscribeResize(cb: () => void) {
  window.addEventListener("resize", cb);
  return () => window.removeEventListener("resize", cb);
}

const emptySubscribe = () => () => {};

let cachedWebglSupport: boolean | null = null;
function checkWebGL(): boolean {
  if (typeof window === "undefined") return false;
  if (cachedWebglSupport !== null) return cachedWebglSupport;
  try {
    const testCanvas = document.createElement("canvas");
    const gl =
      testCanvas.getContext("webgl2") ||
      testCanvas.getContext("webgl") ||
      testCanvas.getContext("experimental-webgl");
    cachedWebglSupport = Boolean(gl);
  } catch {
    cachedWebglSupport = false;
  }
  return cachedWebglSupport;
}

export function HeroCanvas() {
  const isMobile = useSyncExternalStore(
    subscribeResize,
    () => window.innerWidth < 768,
    () => false
  );
  const reducedMotion = useSyncExternalStore(
    emptySubscribe,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );
  const webglReady = useSyncExternalStore(
    emptySubscribe,
    checkWebGL,
    () => false
  );

  if (!webglReady) {
    return <StaticAuraFallback />;
  }

  return (
    <WebGLErrorBoundary fallback={<StaticAuraFallback />}>
      <div aria-hidden="true" className="absolute inset-0">
        <Canvas
          dpr={isMobile ? [1, 1.25] : [1, 1.5]}
          camera={{ position: [0, 0, 5.4], fov: 48 }}
          gl={{
            antialias: !isMobile,
            alpha: true,
            powerPreference: "high-performance",
          }}
        >
          <SubtleAuraScene isMobile={isMobile} reducedMotion={reducedMotion} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
