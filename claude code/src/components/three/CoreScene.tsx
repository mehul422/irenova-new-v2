"use client";

import { useRef } from "react";
import * as THREE from "three";
import { useThreeScene } from "./useThreeScene";

/**
 * Mode X intelligence core: a wireframe icosahedral shell around a
 * pulsing emissive core, two counter-rotating gyroscopic rings and an
 * electron swarm — the visual identity of unified rocket intelligence.
 */
export default function CoreScene({ className = "" }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useThreeScene(
    mountRef,
    ({ scene, reduced }) => {
      const group = new THREE.Group();
      const disposables: { dispose: () => void }[] = [];

      // Outer wireframe shell
      const shellGeo = new THREE.IcosahedronGeometry(1.35, 1);
      const edges = new THREE.EdgesGeometry(shellGeo);
      const shellMat = new THREE.LineBasicMaterial({
        color: 0x2ee8c8,
        transparent: true,
        opacity: 0.4,
      });
      disposables.push(shellGeo, edges, shellMat);
      const shell = new THREE.LineSegments(edges, shellMat);
      group.add(shell);

      // Inner core — emissive, breathing
      const coreGeo = new THREE.IcosahedronGeometry(0.55, 2);
      const coreMat = new THREE.MeshStandardMaterial({
        color: 0x0d2926,
        emissive: 0x2ee8c8,
        emissiveIntensity: 0.9,
        metalness: 0.6,
        roughness: 0.35,
        flatShading: true,
      });
      disposables.push(coreGeo, coreMat);
      const core = new THREE.Mesh(coreGeo, coreMat);
      group.add(core);

      // Gyroscopic rings
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0x2ee8c8,
        transparent: true,
        opacity: 0.35,
        side: THREE.DoubleSide,
      });
      const ringGeoA = new THREE.TorusGeometry(0.95, 0.012, 8, 90);
      const ringGeoB = new THREE.TorusGeometry(1.12, 0.008, 8, 90);
      disposables.push(ringMat, ringGeoA, ringGeoB);
      const ringA = new THREE.Mesh(ringGeoA, ringMat);
      const ringB = new THREE.Mesh(ringGeoB, ringMat);
      ringA.rotation.x = Math.PI / 2.4;
      ringB.rotation.x = Math.PI / 1.7;
      ringB.rotation.y = Math.PI / 3;
      group.add(ringA, ringB);

      // Electron swarm
      const COUNT = 90;
      const swarmGeo = new THREE.BufferGeometry();
      const swarmPos = new Float32Array(COUNT * 3);
      const orbits: { r: number; speed: number; phase: number; tilt: number }[] = [];
      for (let i = 0; i < COUNT; i++) {
        orbits.push({
          r: 0.75 + Math.random() * 0.75,
          speed: 0.3 + Math.random() * 0.7,
          phase: Math.random() * Math.PI * 2,
          tilt: Math.random() * Math.PI,
        });
      }
      swarmGeo.setAttribute("position", new THREE.BufferAttribute(swarmPos, 3));
      const swarmMat = new THREE.PointsMaterial({
        color: 0x8bfce6,
        size: 0.035,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      disposables.push(swarmGeo, swarmMat);
      const swarm = new THREE.Points(swarmGeo, swarmMat);
      group.add(swarm);

      const key = new THREE.DirectionalLight(0xdfefff, 1.6);
      key.position.set(2, 3, 4);
      const glow = new THREE.PointLight(0x2ee8c8, 6, 8, 2);
      scene.add(key, glow, new THREE.AmbientLight(0x113333, 0.6));
      scene.add(group);

      let targetRy = 0;
      const onPointer = (e: PointerEvent) => {
        targetRy = (e.clientX / window.innerWidth - 0.5) * 0.6;
      };
      if (!reduced) window.addEventListener("pointermove", onPointer, { passive: true });

      return {
        tick: (t) => {
          shell.rotation.y = t * 0.1;
          shell.rotation.x = Math.sin(t * 0.15) * 0.15;
          core.rotation.y = -t * 0.25;
          const pulse = 1 + Math.sin(t * 1.6) * 0.06;
          core.scale.setScalar(pulse);
          coreMat.emissiveIntensity = 0.75 + Math.sin(t * 1.6) * 0.3;
          ringA.rotation.z = t * 0.4;
          ringB.rotation.z = -t * 0.3;
          group.rotation.y += (targetRy - group.rotation.y) * 0.04;
          const pos = swarmGeo.getAttribute("position") as THREE.BufferAttribute;
          for (let i = 0; i < COUNT; i++) {
            const o = orbits[i];
            const a = t * o.speed + o.phase;
            pos.setXYZ(
              i,
              Math.cos(a) * o.r,
              Math.sin(a) * Math.sin(o.tilt) * o.r * 0.6,
              Math.sin(a) * Math.cos(o.tilt) * o.r
            );
          }
          pos.needsUpdate = true;
        },
        dispose: () => {
          window.removeEventListener("pointermove", onPointer);
          disposables.forEach((d) => d.dispose());
        },
      };
    },
    { fov: 40, z: 4.2 }
  );

  return <div ref={mountRef} aria-hidden className={`pointer-events-none ${className}`} />;
}
