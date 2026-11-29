"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

/** Horizontal brass filaments — reads as gallery track lighting behind the room wall. */
function FilamentRails({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const mats = useRef<THREE.LineBasicMaterial[]>([]);

  const lines = useMemo(() => {
    const out: THREE.Line[] = [];
    mats.current = [];
    for (let i = 0; i < 7; i++) {
      const y = -1.6 + i * 0.52;
      const geo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-6.5, y, -0.8 - i * 0.08),
        new THREE.Vector3(6.5, y + (i % 2 === 0 ? 0.08 : -0.06), -0.4),
      ]);
      const mat = new THREE.LineBasicMaterial({
        color: i % 3 === 0 ? "#B8924A" : "#A7C0D1",
        transparent: true,
        opacity: 0.12 + (i % 3) * 0.04,
      });
      mats.current.push(mat);
      out.push(new THREE.Line(geo, mat));
    }
    return out;
  }, []);

  useFrame((state) => {
    if (reduced || !group.current) return;
    const t = state.clock.elapsedTime;
    group.current.position.x = Math.sin(t * 0.12) * 0.18;
    mats.current.forEach((mat, i) => {
      mat.opacity = 0.08 + Math.sin(t * 0.55 + i * 0.9) * 0.07;
    });
  });

  return (
    <group ref={group}>
      {lines.map((line, i) => (
        <primitive key={i} object={line} />
      ))}
    </group>
  );
}

function MistPlanes({ reduced }: { reduced: boolean }) {
  const a = useRef<THREE.Mesh>(null);
  const b = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (reduced) return;
    const t = state.clock.elapsedTime;
    if (a.current) {
      a.current.position.x = Math.sin(t * 0.09) * 0.4;
      a.current.rotation.z = Math.sin(t * 0.07) * 0.08;
    }
    if (b.current) {
      b.current.position.x = Math.cos(t * 0.11) * 0.35;
      b.current.rotation.z = Math.cos(t * 0.08) * 0.1;
    }
  });

  return (
    <>
      <mesh ref={a} position={[-1.2, 0.4, -1.6]} rotation={[0.2, 0.1, -0.2]}>
        <planeGeometry args={[7, 3.2]} />
        <meshBasicMaterial color="#3D5A80" transparent opacity={0.07} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <mesh ref={b} position={[2.1, -0.5, -1.2]} rotation={[-0.15, -0.2, 0.25]}>
        <planeGeometry args={[5.5, 2.6]} />
        <meshBasicMaterial color="#1A3344" transparent opacity={0.1} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
    </>
  );
}

function PointerLift({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (reduced) return;
    const onMove = (e: PointerEvent) => {
      target.current.x = (e.clientX / window.innerWidth - 0.5) * 0.55;
      target.current.y = -(e.clientY / window.innerHeight - 0.5) * 0.28;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced]);

  useFrame((_, dt) => {
    if (!group.current) return;
    const damp = 1 - Math.exp(-dt * 2.8);
    group.current.position.x += (target.current.x - group.current.position.x) * damp;
    group.current.position.y += (target.current.y - group.current.position.y) * damp;
  });

  return (
    <group ref={group}>
      <FilamentRails reduced={reduced} />
      <MistPlanes reduced={reduced} />
      {!reduced && (
        <Sparkles count={28} scale={[14, 5.5, 3]} size={1.6} speed={0.12} opacity={0.26} color="#B8924A" />
      )}
    </group>
  );
}

function Scene({ reduced }: { reduced: boolean }) {
  return (
    <>
      <fog attach="fog" args={["#07131C", 6, 16]} />
      <ambientLight intensity={0.35} />
      <pointLight position={[4, 1.5, 3]} intensity={0.75} color="#B8924A" />
      <pointLight position={[-3.5, -0.5, 2]} intensity={0.55} color="#A7C0D1" />
      <PointerLift reduced={reduced} />
    </>
  );
}

export function WingField({ className }: { className?: string }) {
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
        dpr={[1, 1.4]}
        camera={{ position: [0, 0, 5], fov: 40 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        style={{ width: "100%", height: "100%", background: "transparent" }}
      >
        <Scene reduced={reduced} />
      </Canvas>
    </div>
  );
}
