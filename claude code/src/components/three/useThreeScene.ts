"use client";

import { useEffect, type RefObject } from "react";
import * as THREE from "three";

export interface SceneHandles {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  reduced: boolean;
}

export interface SceneController {
  /** Called every frame with elapsed seconds (once, for reduced motion). */
  tick: (t: number) => void;
  /** Scene-specific resource cleanup. */
  dispose: () => void;
}

interface Options {
  fov?: number;
  z?: number;
}

/**
 * Shared lifecycle for every 3D centerpiece: renderer setup, DPR clamp,
 * resize observation, off-screen + tab-hidden pausing, reduced-motion
 * single-frame rendering, and guaranteed disposal. Scenes only supply
 * their content and a tick.
 */
export function useThreeScene(
  mountRef: RefObject<HTMLDivElement | null>,
  build: (handles: SceneHandles) => SceneController,
  { fov = 40, z = 6 }: Options = {}
) {
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);
    renderer.domElement.style.display = "block";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 100);
    camera.position.set(0, 0, z);

    const controller = build({ scene, camera, renderer, reduced });

    const resize = () => {
      const { width, height } = mount.getBoundingClientRect();
      if (width === 0 || height === 0) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(mount);
    resize();

    let raf = 0;
    let visible = true;
    const clock = new THREE.Clock();

    const render = () => {
      controller.tick(clock.getElapsedTime());
      renderer.render(scene, camera);
    };
    const loop = () => {
      render();
      raf = requestAnimationFrame(loop);
    };

    if (reduced) render();
    else raf = requestAnimationFrame(loop);

    const io = new IntersectionObserver(
      ([entry]) => {
        const nowVisible = entry.isIntersecting;
        if (nowVisible && !visible && !reduced) {
          visible = true;
          raf = requestAnimationFrame(loop);
        } else if (!nowVisible && visible) {
          visible = false;
          cancelAnimationFrame(raf);
        }
      },
      { threshold: 0.02 }
    );
    io.observe(mount);

    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && visible && !reduced) raf = requestAnimationFrame(loop);
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      controller.dispose();
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
