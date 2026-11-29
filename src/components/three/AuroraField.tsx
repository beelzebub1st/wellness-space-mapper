"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

function Constellation({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);

  const lines = useMemo(() => {
    const pairs: [THREE.Vector3, THREE.Vector3][] = [
      [new THREE.Vector3(-3.2, 1.4, -1), new THREE.Vector3(-1.1, 0.6, 0.2)],
      [new THREE.Vector3(-1.1, 0.6, 0.2), new THREE.Vector3(0.4, 1.5, -0.4)],
      [new THREE.Vector3(0.4, 1.5, -0.4), new THREE.Vector3(2.2, 0.9, 0.1)],
      [new THREE.Vector3(2.2, 0.9, 0.1), new THREE.Vector3(3.4, 1.7, -0.6)],
      [new THREE.Vector3(-2.4, -0.8, 0.3), new THREE.Vector3(-0.6, -0.2, -0.2)],
      [new THREE.Vector3(-0.6, -0.2, -0.2), new THREE.Vector3(1.2, -0.9, 0.4)],
      [new THREE.Vector3(1.2, -0.9, 0.4), new THREE.Vector3(2.8, -0.3, -0.3)],
    ];
    return pairs.map(([a, b], i) => {
      const geo = new THREE.BufferGeometry().setFromPoints([a, b]);
      const mat = new THREE.LineBasicMaterial({
        color: i % 2 === 0 ? "#C9A96E" : "#7BA8C9",
        transparent: true,
        opacity: 0.35,
      });
      return new THREE.Line(geo, mat);
    });
  }, []);

  useFrame((state) => {
    if (reduced || !group.current) return;
    const t = state.clock.elapsedTime;
    group.current.rotation.z = Math.sin(t * 0.08) * 0.04;
    group.current.position.y = Math.sin(t * 0.25) * 0.06;
    lines.forEach((line, i) => {
      const mat = line.material as THREE.LineBasicMaterial;
      mat.opacity = 0.18 + Math.sin(t * 0.9 + i * 0.7) * 0.14;
    });
  });

  return (
    <group ref={group} position={[0.8, 0.2, 0]}>
      {lines.map((line, i) => (
        <primitive key={i} object={line} />
      ))}
    </group>
  );
}

function DriftOrbs({ reduced }: { reduced: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const geo = useMemo(() => {
    const positions = new Float32Array(240);
    for (let i = 0; i < 80; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 11;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 6.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return g;
  }, []);

  useFrame((state) => {
    if (reduced || !ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.025;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.07) * 0.05;
  });

  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial color="#A7C0D1" size={0.035} sizeAttenuation transparent opacity={0.55} />
    </points>
  );
}

function SoftRibbon({ reduced }: { reduced: boolean }) {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (reduced || !mesh.current) return;
    const t = state.clock.elapsedTime;
    mesh.current.rotation.z = Math.sin(t * 0.12) * 0.15;
    mesh.current.position.x = 1.2 + Math.sin(t * 0.2) * 0.15;
  });

  return (
    <mesh ref={mesh} position={[1.4, -0.2, -1]} rotation={[0.4, 0.2, -0.35]}>
      <planeGeometry args={[5.5, 2.2, 1, 1]} />
      <meshBasicMaterial color="#3D5A80" transparent opacity={0.08} side={THREE.DoubleSide} depthWrite={false} />
    </mesh>
  );
}

function PointerCurrents({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (reduced) return;
    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      target.current.x = nx * 0.35;
      target.current.y = -ny * 0.22;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced]);

  useFrame((_, dt) => {
    if (!group.current) return;
    const damp = 1 - Math.exp(-dt * 3.2);
    group.current.position.x += (target.current.x - group.current.position.x) * damp;
    group.current.position.y += (target.current.y - group.current.position.y) * damp;
    group.current.rotation.z += ((target.current.x * 0.04) - group.current.rotation.z) * damp;
  });

  return (
    <group ref={group}>
      <SoftRibbon reduced={reduced} />
      <Constellation reduced={reduced} />
      <DriftOrbs reduced={reduced} />
      {!reduced && <Sparkles count={22} scale={[10, 6, 4]} size={1.4} speed={0.12} opacity={0.28} color="#B8924A" />}
    </group>
  );
}

function Scene({ reduced }: { reduced: boolean }) {
  return (
    <>
      <fog attach="fog" args={["#07131C", 7, 17]} />
      <ambientLight intensity={0.4} />
      <pointLight position={[3, 2, 4]} intensity={0.9} color="#C9A96E" />
      <pointLight position={[-4, -1, 2]} intensity={0.7} color="#7BA8C9" />
      <PointerCurrents reduced={reduced} />
    </>
  );
}

export function AuroraField({ className }: { className?: string }) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <div className={className} aria-hidden>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.2], fov: 42 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        style={{ width: "100%", height: "100%", background: "transparent" }}
      >
        <Scene reduced={reduced} />
      </Canvas>
    </div>
  );
}
