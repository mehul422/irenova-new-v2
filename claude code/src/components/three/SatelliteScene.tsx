"use client";

import { useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { useThreeScene } from "./useThreeScene";

/** Procedural solar-cell grid texture. */
function makePanelTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 64;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#0b2436";
  ctx.fillRect(0, 0, 128, 64);
  ctx.strokeStyle = "rgba(90,170,220,0.55)";
  ctx.lineWidth = 1;
  for (let x = 0; x <= 128; x += 16) {
    ctx.beginPath();
    ctx.moveTo(x + 0.5, 0);
    ctx.lineTo(x + 0.5, 64);
    ctx.stroke();
  }
  for (let y = 0; y <= 64; y += 16) {
    ctx.beginPath();
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(128, y + 0.5);
    ctx.stroke();
  }
  return new THREE.CanvasTexture(canvas);
}

/**
 * Telemetry satellite: gold-foil bus, gridded solar wings, comms dish
 * and whip antenna in a slow orbital tumble with cursor parallax.
 */
export default function SatelliteScene({ className = "" }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useThreeScene(
    mountRef,
    ({ scene, renderer, reduced }) => {
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;
      scene.environmentIntensity = 0.5;

      const group = new THREE.Group();
      const disposables: { dispose: () => void }[] = [];

      // Bus — gold multilayer insulation
      const busGeo = new THREE.BoxGeometry(0.62, 0.78, 0.62);
      const busMat = new THREE.MeshStandardMaterial({
        color: 0xc8963f,
        metalness: 0.85,
        roughness: 0.45,
      });
      disposables.push(busGeo, busMat);
      group.add(new THREE.Mesh(busGeo, busMat));

      // Solar wings
      const panelTex = makePanelTexture();
      const panelMat = new THREE.MeshStandardMaterial({
        map: panelTex,
        metalness: 0.4,
        roughness: 0.35,
        emissive: 0x14304a,
        emissiveIntensity: 0.5,
        side: THREE.DoubleSide,
      });
      const armGeo = new THREE.CylinderGeometry(0.02, 0.02, 0.34, 8);
      const panelGeo = new THREE.BoxGeometry(1.5, 0.5, 0.02);
      const armMat = new THREE.MeshStandardMaterial({ color: 0x777f85, metalness: 0.9, roughness: 0.3 });
      disposables.push(panelTex, panelMat, armGeo, panelGeo, armMat);
      for (const side of [-1, 1]) {
        const arm = new THREE.Mesh(armGeo, armMat);
        arm.rotation.z = Math.PI / 2;
        arm.position.x = side * 0.45;
        const wing = new THREE.Mesh(panelGeo, panelMat);
        wing.position.x = side * 1.36;
        group.add(arm, wing);
      }

      // Comms dish + feed
      const dishProfile: THREE.Vector2[] = [];
      for (let i = 0; i <= 16; i++) {
        const f = i / 16;
        dishProfile.push(new THREE.Vector2(f * 0.3, f * f * 0.14));
      }
      const dishGeo = new THREE.LatheGeometry(dishProfile, 40);
      const dishMat = new THREE.MeshStandardMaterial({
        color: 0xd8dde0,
        metalness: 0.7,
        roughness: 0.3,
        side: THREE.DoubleSide,
      });
      disposables.push(dishGeo, dishMat);
      const dish = new THREE.Mesh(dishGeo, dishMat);
      dish.position.set(0, 0.52, 0.18);
      dish.rotation.x = -Math.PI / 3;
      group.add(dish);

      const antGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.6, 6);
      disposables.push(antGeo);
      const antenna = new THREE.Mesh(antGeo, armMat);
      antenna.position.y = -0.65;
      group.add(antenna);

      const key = new THREE.DirectionalLight(0xfff4e0, 2.4);
      key.position.set(4, 3, 3);
      const rim = new THREE.DirectionalLight(0x2ee8c8, 1.2);
      rim.position.set(-3, -1, -2);
      scene.add(key, rim, new THREE.AmbientLight(0x1a2a33, 0.5), group);

      let targetRy = 0;
      const onPointer = (e: PointerEvent) => {
        targetRy = (e.clientX / window.innerWidth - 0.5) * 0.5;
      };
      if (!reduced) window.addEventListener("pointermove", onPointer, { passive: true });

      return {
        tick: (t) => {
          group.rotation.y = t * 0.16 + targetRy;
          group.rotation.x = Math.sin(t * 0.12) * 0.18;
          group.rotation.z = Math.sin(t * 0.09) * 0.1;
          group.position.y = Math.sin(t * 0.4) * 0.08;
        },
        dispose: () => {
          window.removeEventListener("pointermove", onPointer);
          disposables.forEach((d) => d.dispose());
          envTex.dispose();
          pmrem.dispose();
        },
      };
    },
    { fov: 38, z: 4 }
  );

  return <div ref={mountRef} aria-hidden className={`pointer-events-none ${className}`} />;
}
