"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

function LightShafts({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);

  const shafts = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => {
      const x = -3.6 + i * 1.2;
      const geo = new THREE.PlaneGeometry(0.28 + (i % 2) * 0.18, 8.2);
      const mat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? "#B8924A" : "#A7C0D1",
        transparent: true,
        opacity: 0.05 + (i % 3) * 0.012,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, 0, -1.4 - i * 0.08);
      mesh.rotation.z = (i - 3) * 0.035;
      return mesh;
    });
  }, []);

  useFrame((state) => {
    if (reduced || !group.current) return;
    const t = state.clock.elapsedTime;
    group.current.position.y = Math.sin(t * 0.14) * 0.14;
    shafts.forEach((mesh, i) => {
      const mat = mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.04 + Math.sin(t * 0.45 + i * 0.8) * 0.028;
      mesh.position.y = Math.sin(t * 0.2 + i * 0.55) * 0.18;
    });
  });

  return (
    <group ref={group}>
      {shafts.map((mesh, i) => (
        <primitive key={i} object={mesh} />
      ))}
    </group>
  );
}

function VaultRing({ reduced }: { reduced: boolean }) {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!mesh.current) return;
    const t = state.clock.elapsedTime;
    if (!reduced) {
      mesh.current.rotation.z = t * 0.08;
      mesh.current.rotation.x = 0.55 + Math.sin(t * 0.2) * 0.06;
    }
    const mat = mesh.current.material as THREE.MeshBasicMaterial;
    mat.opacity = 0.12 + Math.sin(t * 0.6) * 0.04;
  });

  return (
    <mesh ref={mesh} position={[0, 0.15, -1.6]} rotation={[0.55, 0, 0]}>
      <torusGeometry args={[2.15, 0.012, 12, 96]} />
      <meshBasicMaterial color="#B8924A" transparent opacity={0.14} depthWrite={false} />
    </mesh>
  );
}

function VaultRingInner({ reduced }: { reduced: boolean }) {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!mesh.current || reduced) return;
    const t = state.clock.elapsedTime;
    mesh.current.rotation.z = -t * 0.12;
  });

  return (
    <mesh ref={mesh} position={[0, 0.15, -1.45]} rotation={[0.55, 0, 0]}>
      <torusGeometry args={[1.35, 0.008, 10, 72]} />
      <meshBasicMaterial color="#A7C0D1" transparent opacity={0.1} depthWrite={false} />
    </mesh>
  );
}

function FilamentWeb({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const mats = useRef<THREE.LineBasicMaterial[]>([]);

  const lines = useMemo(() => {
    const pts = [
      [-2.8, 1.6, -0.5],
      [-1.2, 2.1, 0.1],
      [0.3, 1.5, -0.3],
      [1.8, 2.0, 0.2],
      [3.0, 1.2, -0.4],
      [-2.2, -1.4, 0.2],
      [-0.4, -1.8, -0.2],
      [1.4, -1.3, 0.3],
      [2.6, -1.9, -0.1],
    ].map((p) => new THREE.Vector3(...p));

    const pairs: [number, number][] = [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [5, 6],
      [6, 7],
      [7, 8],
      [1, 6],
      [3, 7],
      [2, 6],
    ];

    mats.current = [];
    return pairs.map(([a, b], i) => {
      const geo = new THREE.BufferGeometry().setFromPoints([pts[a], pts[b]]);
      const mat = new THREE.LineBasicMaterial({
        color: i % 2 === 0 ? "#B8924A" : "#A7C0D1",
        transparent: true,
        opacity: 0.22,
      });
      mats.current.push(mat);
      return new THREE.Line(geo, mat);
    });
  }, []);

  useFrame((state) => {
    if (reduced || !group.current) return;
    const t = state.clock.elapsedTime;
    group.current.rotation.z = Math.sin(t * 0.07) * 0.05;
    mats.current.forEach((mat, i) => {
      mat.opacity = 0.12 + Math.sin(t * 0.85 + i) * 0.1;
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

function OrbitDust({ reduced }: { reduced: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const geo = useMemo(() => {
    const positions = new Float32Array(270);
    for (let i = 0; i < 90; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 7.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return g;
  }, []);

  useFrame((state) => {
    if (reduced || !ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.028;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.05) * 0.05;
  });

  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial color="#A7C0D1" size={0.03} sizeAttenuation transparent opacity={0.55} />
    </points>
  );
}

function SoftHalo({ reduced }: { reduced: boolean }) {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (reduced || !mesh.current) return;
    const t = state.clock.elapsedTime;
    mesh.current.scale.setScalar(1 + Math.sin(t * 0.32) * 0.08);
    (mesh.current.material as THREE.MeshBasicMaterial).opacity = 0.07 + Math.sin(t * 0.48) * 0.03;
  });

  return (
    <mesh ref={mesh} position={[0, 0.2, -2.1]}>
      <circleGeometry args={[2.8, 64]} />
      <meshBasicMaterial color="#B8924A" transparent opacity={0.08} depthWrite={false} />
    </mesh>
  );
}

function PointerVault({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (reduced) return;
    const onMove = (e: PointerEvent) => {
      target.current.x = (e.clientX / window.innerWidth - 0.5) * 0.45;
      target.current.y = -(e.clientY / window.innerHeight - 0.5) * 0.25;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced]);

  useFrame((_, dt) => {
    if (!group.current) return;
    const damp = 1 - Math.exp(-dt * 2.6);
    group.current.position.x += (target.current.x - group.current.position.x) * damp;
    group.current.position.y += (target.current.y - group.current.position.y) * damp;
  });

  return (
    <group ref={group}>
      <SoftHalo reduced={reduced} />
      <VaultRing reduced={reduced} />
      <VaultRingInner reduced={reduced} />
      <FilamentWeb reduced={reduced} />
      <LightShafts reduced={reduced} />
      <OrbitDust reduced={reduced} />
      {!reduced && <Sparkles count={58} scale={[11, 7, 4]} size={1.85} speed={0.16} opacity={0.45} color="#B8924A" />}
    </group>
  );
}

function Scene({ reduced }: { reduced: boolean }) {
  return (
    <>
      <fog attach="fog" args={["#07131C", 4.5, 13]} />
      <ambientLight intensity={0.32} />
      <pointLight position={[0, 2.2, 3.2]} intensity={1.05} color="#B8924A" />
      <pointLight position={[-3.2, -1.2, 2]} intensity={0.55} color="#7BA8C9" />
      <pointLight position={[3, 0.5, 1.5]} intensity={0.35} color="#A7C0D1" />
      <PointerVault reduced={reduced} />
    </>
  );
}

export function VaultField({ className }: { className?: string }) {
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
        camera={{ position: [0, 0, 5], fov: 42 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        style={{ width: "100%", height: "100%", background: "transparent" }}
      >
        <Scene reduced={reduced} />
      </Canvas>
    </div>
  );
}
