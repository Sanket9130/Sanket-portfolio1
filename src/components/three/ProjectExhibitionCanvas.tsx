"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ExhibitionSceneProps {
  activeIndex: number;
  paused: boolean;
}

/**
 * Shared lightweight procedural 3D sculpture that morphs its visible technical object
 * per active project (0..4) inside ONE single WebGL canvas.
 * Properly disposes geometries & materials on unmount.
 */
function ProjectSculptures({
  activeIndex,
  paused,
}: ExhibitionSceneProps) {
  const rootRef = useRef<THREE.Group>(null);
  const scanRef = useRef<THREE.Mesh>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  // Pre-create reusable route curve geometry for Project 04 (CityRide)
  const routeGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.4, -0.7, 0.2),
      new THREE.Vector3(-0.9, 0.55, -0.4),
      new THREE.Vector3(0.8, -0.35, 0.5),
      new THREE.Vector3(2.3, 0.75, -0.2),
    ]);
    return new THREE.TubeGeometry(curve, 48, 0.035, 8, false);
  }, []);

  useEffect(() => {
    return () => {
      routeGeo.dispose();
    };
  }, [routeGeo]);

  useFrame((_, delta) => {
    if (paused || !rootRef.current) return;
    const dt = Math.min(delta, 0.05);
    rootRef.current.rotation.y += dt * 0.22;
    rootRef.current.rotation.x = THREE.MathUtils.lerp(
      rootRef.current.rotation.x,
      pointer.current.y * 0.18 + 0.14,
      dt * 3
    );
    rootRef.current.position.x = THREE.MathUtils.lerp(
      rootRef.current.position.x,
      pointer.current.x * 0.28,
      dt * 3
    );

    if (scanRef.current && activeIndex === 1) {
      scanRef.current.rotation.z -= dt * 1.1;
    }
  });

  return (
    <group ref={rootRef}>
      {/* 01 · Guru Sai Suppliers — Business Tech Node Frame */}
      {activeIndex === 0 && (
        <group>
          <mesh rotation={[0.4, 0.6, 0]}>
            <boxGeometry args={[2.1, 2.1, 2.1]} />
            <meshBasicMaterial color="#EFEDDF" wireframe transparent opacity={0.22} />
          </mesh>
          <mesh rotation={[-0.3, 0.2, 0.4]}>
            <octahedronGeometry args={[1.15, 0]} />
            <meshBasicMaterial color="#E5251A" wireframe transparent opacity={0.55} />
          </mesh>
          {[
            [1.35, 0.7, 0.4],
            [-1.25, -0.6, 0.5],
            [0.3, 1.3, -0.6],
            [-0.4, -1.2, -0.5],
          ].map(([x, y, z], i) => (
            <mesh key={i} position={[x, y, z]}>
              <boxGeometry args={[0.12, 0.12, 0.12]} />
              <meshBasicMaterial color="#E5251A" />
            </mesh>
          ))}
        </group>
      )}

      {/* 02 · Ayush Security Force — Tactical Radar & Geofence Perimeter Rings */}
      {activeIndex === 1 && (
        <group rotation={[0.55, 0, 0]}>
          {[1.9, 1.35, 0.8].map((r, i) => (
            <mesh key={r}>
              <ringGeometry args={[r - 0.025, r, 64]} />
              <meshBasicMaterial
                color={i === 1 ? "#E5251A" : "#EFEDDF"}
                side={THREE.DoubleSide}
                transparent
                opacity={i === 1 ? 0.65 : 0.22}
              />
            </mesh>
          ))}
          <mesh ref={scanRef} position={[0, 0, 0.02]}>
            <ringGeometry args={[0.05, 1.88, 32, 1, 0, Math.PI / 5]} />
            <meshBasicMaterial
              color="#E5251A"
              side={THREE.DoubleSide}
              transparent
              opacity={0.24}
            />
          </mesh>
          <mesh position={[0, 0, 0.05]}>
            <sphereGeometry args={[0.1, 16, 16]} />
            <meshBasicMaterial color="#FF4D3D" />
          </mesh>
        </group>
      )}

      {/* 03 · Hotel Management POS System — Stacked Digital Terminal / Receipt Layers */}
      {activeIndex === 2 && (
        <group rotation={[0.28, -0.35, 0]}>
          {[-0.85, -0.25, 0.35, 0.95].map((y, i) => (
            <mesh key={y} position={[0, y * 0.65, i * 0.16 - 0.24]}>
              <boxGeometry args={[2.1 - i * 0.18, 0.06, 1.45 - i * 0.12]} />
              <meshBasicMaterial
                color={i === 3 ? "#E5251A" : "#EFEDDF"}
                wireframe
                transparent
                opacity={i === 3 ? 0.65 : 0.25}
              />
            </mesh>
          ))}
        </group>
      )}

      {/* 04 · CityRide Car Rental — Automotive Route Curve & Velocity Rings */}
      {activeIndex === 3 && (
        <group>
          <mesh geometry={routeGeo}>
            <meshBasicMaterial color="#E5251A" transparent opacity={0.85} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0.3, 0]}>
            <torusGeometry args={[1.7, 0.015, 8, 64]} />
            <meshBasicMaterial color="#EFEDDF" transparent opacity={0.22} />
          </mesh>
          <mesh position={[-2.4, -0.7, 0.2]}>
            <sphereGeometry args={[0.1, 12, 12]} />
            <meshBasicMaterial color="#EFEDDF" />
          </mesh>
          <mesh position={[2.3, 0.75, -0.2]}>
            <sphereGeometry args={[0.12, 12, 12]} />
            <meshBasicMaterial color="#E5251A" />
          </mesh>
        </group>
      )}

      {/* 05 · Prime Elite — Architectural Blueprint Massing & Plot Grid */}
      {activeIndex === 4 && (
        <group rotation={[0.22, 0.45, 0]}>
          <gridHelper args={[4.4, 12, "#E5251A", "#2B2B2B"]} position={[0, -0.95, 0]} />
          <mesh position={[-0.45, -0.1, 0]}>
            <boxGeometry args={[1.1, 1.7, 1.1]} />
            <meshBasicMaterial color="#EFEDDF" wireframe transparent opacity={0.32} />
          </mesh>
          <mesh position={[0.65, -0.4, 0.25]}>
            <boxGeometry args={[0.9, 1.1, 0.9]} />
            <meshBasicMaterial color="#E5251A" wireframe transparent opacity={0.58} />
          </mesh>
        </group>
      )}
    </group>
  );
}

export default function ProjectExhibitionCanvas({
  activeIndex,
  paused,
}: ExhibitionSceneProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-75"
    >
      <Canvas
        frameloop={paused ? "never" : "always"}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.4, 5.4], fov: 40 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "low-power",
        }}
      >
        <ProjectSculptures activeIndex={activeIndex} paused={paused} />
      </Canvas>
    </div>
  );
}
