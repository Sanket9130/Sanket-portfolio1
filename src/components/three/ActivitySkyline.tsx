"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import * as THREE from "three";

interface ActivitySkylineProps {
  bars: number[];
}

function BarsMesh({ bars }: { bars: number[] }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const { invalidate } = useThree();

  const count = Math.max(1, bars.length);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const color = useMemo(() => new THREE.Color(), []);

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;

    const spacing = 0.55;
    const offset = ((count - 1) * spacing) / 2;

    bars.forEach((level, idx) => {
      const h = Math.max(0.25, level * 2.4);
      dummy.position.set(idx * spacing - offset, h / 2 - 1.1, 0);
      dummy.scale.set(0.36, h, 0.36);
      dummy.updateMatrix();
      mesh.setMatrixAt(idx, dummy.matrix);

      // Signal red height ramp (#5A0A07 -> #E5251A -> #FF4D3D)
      color.setRGB(
        0.35 + level * 0.62,
        0.04 + level * 0.14,
        0.03 + level * 0.1
      );
      mesh.setColorAt(idx, color);
    });

    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    invalidate();
  }, [bars, count, dummy, color, invalidate]);

  return (
    <group rotation={[0.38, -0.45, 0]}>
      <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial roughness={0.35} metalness={0.25} />
      </instancedMesh>
    </group>
  );
}

export default function ActivitySkyline({ bars }: ActivitySkylineProps) {
  if (bars.length === 0) return null;

  return (
    <div className="h-[210px] w-full">
      <Canvas
        frameloop="demand"
        dpr={[1, 1.5]}
        camera={{ position: [0, 1.4, 5.8], fov: 36 }}
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      >
        <ambientLight intensity={0.75} />
        <directionalLight position={[4, 6, 5]} intensity={1.8} color="#EFEDDF" />
        <directionalLight position={[-4, 2, -3]} intensity={1.2} color="#E5251A" />
        <BarsMesh bars={bars} />
      </Canvas>
    </div>
  );
}
