"use client";

import { useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { useThreeScene } from "./useThreeScene";

/** Heat-tinted steel: straw → purple → blue bands near the throat. */
function heatColor(tNorm: number): THREE.Color {
  const steel = new THREE.Color(0x6e777c);
  const straw = new THREE.Color(0xa8845c);
  const purple = new THREE.Color(0x6d5a86);
  const blue = new THREE.Color(0x4a6f8e);
  if (tNorm < 0.55) return steel.clone();
  if (tNorm < 0.72) return steel.clone().lerp(straw, (tNorm - 0.55) / 0.17);
  if (tNorm < 0.86) return straw.clone().lerp(purple, (tNorm - 0.72) / 0.14);
  return purple.clone().lerp(blue, (tNorm - 0.86) / 0.14);
}

/** Procedural shimmer texture for exhaust heat distortion. */
function makeShimmerTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  for (let i = 0; i < 400; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = 1 + Math.random() * 6;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(255,150,60,${0.02 + Math.random() * 0.05})`);
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/**
 * Raptor-class full-flow engine, built procedurally: regeneratively
 * cooled bell with heat discoloration (vertex-colored PBR), chamber,
 * manifold rings, feed lines and dual turbopumps — environment-lit for
 * real metallic reflections, with throat glow and heat shimmer.
 */
export default function EngineScene({ className = "" }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useThreeScene(
    mountRef,
    ({ scene, renderer, reduced }) => {
      // HDR-style environment for PBR reflections (no external assets)
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;
      scene.environmentIntensity = 0.42;

      const group = new THREE.Group();
      const disposables: { dispose: () => void }[] = [];

      const metal = (color: number, roughness: number, metalness = 0.92) => {
        const m = new THREE.MeshStandardMaterial({ color, roughness, metalness });
        disposables.push(m);
        return m;
      };

      // ── Nozzle bell: lathe profile, vertex-colored heat bands ──
      const profile: THREE.Vector2[] = [];
      const STEPS = 48;
      for (let i = 0; i <= STEPS; i++) {
        const f = i / STEPS; // 0 top (chamber) → 1 bottom (exit)
        let r: number;
        const y = 1.1 - f * 2.5;
        if (f < 0.22) r = 0.42; // chamber wall
        else if (f < 0.38) r = 0.42 - Math.sin(((f - 0.22) / 0.16) * Math.PI * 0.5) * 0.13; // converge
        else r = 0.29 + Math.pow((f - 0.38) / 0.62, 1.35) * 0.86; // bell expansion
        profile.push(new THREE.Vector2(r, y));
      }
      const bellGeo = new THREE.LatheGeometry(profile, 72);
      const pos = bellGeo.getAttribute("position");
      const colors = new Float32Array(pos.count * 3);
      for (let i = 0; i < pos.count; i++) {
        const y = pos.getY(i);
        // Heat bands strongest just below the throat (y ≈ 0.15)
        const heat = THREE.MathUtils.clamp(1 - Math.abs(y - 0.05) / 1.15, 0, 1);
        const c = heatColor(heat);
        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
      }
      bellGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
      const bellMat = new THREE.MeshStandardMaterial({
        vertexColors: true,
        metalness: 0.88,
        roughness: 0.42,
        side: THREE.DoubleSide,
      });
      disposables.push(bellGeo, bellMat);
      group.add(new THREE.Mesh(bellGeo, bellMat));

      // ── Manifold rings around throat and bell ──
      const ringMat = metal(0x5d6870, 0.4);
      const ringSpecs: [number, number, number][] = [
        [0.32, 0.045, 0.18], // throat manifold
        [0.62, 0.035, -0.55],
        [0.95, 0.035, -1.18],
        [0.45, 0.05, 0.62], // chamber base
      ];
      for (const [radius, tube, y] of ringSpecs) {
        const geo = new THREE.TorusGeometry(radius, tube, 12, 48);
        disposables.push(geo);
        const ring = new THREE.Mesh(geo, ringMat);
        ring.rotation.x = Math.PI / 2;
        ring.position.y = y;
        group.add(ring);
      }

      // ── Chamber head + gimbal block ──
      const headGeo = new THREE.CylinderGeometry(0.34, 0.44, 0.5, 48);
      const gimbalGeo = new THREE.BoxGeometry(0.34, 0.22, 0.34);
      disposables.push(headGeo, gimbalGeo);
      const head = new THREE.Mesh(headGeo, metal(0x777f85, 0.3));
      head.position.y = 1.32;
      const gimbal = new THREE.Mesh(gimbalGeo, metal(0x4a545b, 0.5));
      gimbal.position.y = 1.68;
      group.add(head, gimbal);

      // ── Dual turbopumps (fuel + LOX) ──
      const pumpMat = metal(0x8d979c, 0.28);
      for (const side of [-1, 1]) {
        const body = new THREE.CylinderGeometry(0.16, 0.16, 0.52, 32);
        const dome = new THREE.SphereGeometry(0.16, 32, 16);
        disposables.push(body, dome);
        const pump = new THREE.Mesh(body, pumpMat);
        pump.position.set(side * 0.52, 1.05, 0.12);
        pump.rotation.z = side * 0.28;
        const cap = new THREE.Mesh(dome, pumpMat);
        cap.position.set(side * 0.6, 1.32, 0.12);
        group.add(pump, cap);
      }

      // ── Propellant feed lines: curved tubes hugging the bell ──
      const tubeMat = metal(0x6b747b, 0.38);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const curve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(Math.cos(a) * 0.4, 1.1, Math.sin(a) * 0.4),
          new THREE.Vector3(Math.cos(a) * 0.36, 0.5, Math.sin(a) * 0.36),
          new THREE.Vector3(Math.cos(a) * 0.34, 0.18, Math.sin(a) * 0.34),
          new THREE.Vector3(Math.cos(a) * 0.7, -0.6, Math.sin(a) * 0.7),
          new THREE.Vector3(Math.cos(a) * 1.02, -1.3, Math.sin(a) * 1.02),
        ]);
        const geo = new THREE.TubeGeometry(curve, 40, 0.022, 8);
        disposables.push(geo);
        group.add(new THREE.Mesh(geo, tubeMat));
      }

      // ── Throat glow + inner combustion light ──
      const glowGeo = new THREE.CylinderGeometry(0.26, 0.7, 1.6, 32, 1, true);
      const glowMat = new THREE.MeshBasicMaterial({
        color: 0xff8a3d,
        transparent: true,
        opacity: 0.16,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      disposables.push(glowGeo, glowMat);
      const glow = new THREE.Mesh(glowGeo, glowMat);
      glow.position.y = -0.65;
      group.add(glow);

      const throatLight = new THREE.PointLight(0xff7733, 14, 6, 1.8);
      throatLight.position.set(0, -0.1, 0);
      group.add(throatLight);

      // ── Heat shimmer plume under the bell ──
      const shimmerTex = makeShimmerTexture();
      const shimmerMat = new THREE.MeshBasicMaterial({
        map: shimmerTex,
        transparent: true,
        opacity: 0.4,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const shimmerGeo = new THREE.PlaneGeometry(1.7, 2.4);
      disposables.push(shimmerTex, shimmerMat, shimmerGeo);
      const shimmer = new THREE.Mesh(shimmerGeo, shimmerMat);
      shimmer.position.y = -2.4;
      group.add(shimmer);

      // ── Lighting: cool key, teal rim, faint fill ──
      const key = new THREE.DirectionalLight(0xdfefff, 2.4);
      key.position.set(3, 4, 4);
      const rim = new THREE.DirectionalLight(0x2ee8c8, 1.6);
      rim.position.set(-4, 1, -3);
      const fill = new THREE.AmbientLight(0x223333, 0.5);
      scene.add(key, rim, fill);

      group.position.y = 0.25;
      scene.add(group);

      // Cursor-follow tilt
      let targetRx = 0;
      let targetRy = 0;
      const onPointer = (e: PointerEvent) => {
        targetRy = (e.clientX / window.innerWidth - 0.5) * 0.5;
        targetRx = (e.clientY / window.innerHeight - 0.5) * 0.22;
      };
      if (!reduced) window.addEventListener("pointermove", onPointer, { passive: true });

      return {
        tick: (t) => {
          group.rotation.y = t * 0.12 + targetRy;
          group.rotation.x += (targetRx - group.rotation.x) * 0.05;
          throatLight.intensity = 12 + Math.sin(t * 9) * 2 + Math.sin(t * 23) * 1.2;
          glowMat.opacity = 0.13 + Math.sin(t * 7) * 0.035;
          shimmerTex.offset.y = -t * 0.25;
          shimmer.material.opacity = 0.32 + Math.sin(t * 5) * 0.08;
          // Billboard the shimmer toward camera
          shimmer.rotation.y = -group.rotation.y;
        },
        dispose: () => {
          window.removeEventListener("pointermove", onPointer);
          disposables.forEach((d) => d.dispose());
          ringMat.dispose();
          tubeMat.dispose();
          pumpMat.dispose();
          envTex.dispose();
          pmrem.dispose();
        },
      };
    },
    { fov: 42, z: 5.6 }
  );

  return <div ref={mountRef} aria-hidden className={`pointer-events-none ${className}`} />;
}
