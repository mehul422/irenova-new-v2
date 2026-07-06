"use client";

import { useRef } from "react";
import * as THREE from "three";
import { useThreeScene } from "./useThreeScene";

/**
 * Constellation globe: a dotted sphere with glowing great-circle
 * mission arcs — Irenova's "global engineering community" mark.
 */
export default function GlobeScene({ className = "" }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useThreeScene(
    mountRef,
    ({ scene, reduced }) => {
      const group = new THREE.Group();
      const disposables: { dispose: () => void }[] = [];

      // Dotted sphere
      const COUNT = 900;
      const positions = new Float32Array(COUNT * 3);
      for (let i = 0; i < COUNT; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        positions[i * 3] = Math.sin(phi) * Math.cos(theta) * 1.3;
        positions[i * 3 + 1] = Math.cos(phi) * 1.3;
        positions[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * 1.3;
      }
      const dotsGeo = new THREE.BufferGeometry();
      dotsGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const dotsMat = new THREE.PointsMaterial({
        color: 0x2ee8c8,
        size: 0.022,
        transparent: true,
        opacity: 0.65,
        depthWrite: false,
      });
      disposables.push(dotsGeo, dotsMat);
      group.add(new THREE.Points(dotsGeo, dotsMat));

      // Mission arcs between pseudo-random surface points
      const arcMat = new THREE.MeshBasicMaterial({
        color: 0x8bfce6,
        transparent: true,
        opacity: 0.5,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      disposables.push(arcMat);
      const surfacePoint = (lat: number, lon: number) =>
        new THREE.Vector3(
          Math.cos(lat) * Math.cos(lon) * 1.3,
          Math.sin(lat) * 1.3,
          Math.cos(lat) * Math.sin(lon) * 1.3
        );
      const arcPairs: [number, number, number, number][] = [
        [0.6, 0.4, -0.2, 2.1],
        [0.15, 1.9, 0.7, -1.2],
        [-0.5, 2.8, 0.4, 4.4],
        [0.9, -0.6, -0.15, 1.1],
        [-0.3, 0.2, 0.55, 3.4],
      ];
      for (const [la1, lo1, la2, lo2] of arcPairs) {
        const a = surfacePoint(la1, lo1);
        const b = surfacePoint(la2, lo2);
        const mid = a.clone().add(b).multiplyScalar(0.5).normalize().multiplyScalar(1.85);
        const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
        const geo = new THREE.TubeGeometry(curve, 40, 0.008, 6);
        disposables.push(geo);
        group.add(new THREE.Mesh(geo, arcMat));
      }

      // Equatorial highlight ring
      const eqGeo = new THREE.TorusGeometry(1.42, 0.004, 6, 100);
      disposables.push(eqGeo);
      const eq = new THREE.Mesh(eqGeo, arcMat);
      eq.rotation.x = Math.PI / 2 + 0.3;
      group.add(eq);

      group.rotation.z = -0.15;
      scene.add(group, new THREE.AmbientLight(0xffffff, 0.8));

      let targetRy = 0;
      const onPointer = (e: PointerEvent) => {
        targetRy = (e.clientX / window.innerWidth - 0.5) * 0.5;
      };
      if (!reduced) window.addEventListener("pointermove", onPointer, { passive: true });

      return {
        tick: (t) => {
          group.rotation.y = t * 0.08 + targetRy;
          arcMat.opacity = 0.4 + Math.sin(t * 1.2) * 0.15;
        },
        dispose: () => {
          window.removeEventListener("pointermove", onPointer);
          disposables.forEach((d) => d.dispose());
        },
      };
    },
    { fov: 40, z: 4.4 }
  );

  return <div ref={mountRef} aria-hidden className={`pointer-events-none ${className}`} />;
}
