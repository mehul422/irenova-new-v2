"use client";

import dynamic from "next/dynamic";

const CoreScene = dynamic(() => import("./CoreScene"), { ssr: false });
const SatelliteScene = dynamic(() => import("./SatelliteScene"), { ssr: false });
const GlobeScene = dynamic(() => import("./GlobeScene"), { ssr: false });

interface SceneMountProps {
  scene: "core" | "satellite" | "globe";
  className?: string;
}

/**
 * Client bridge so server-rendered pages can lazy-mount a WebGL
 * centerpiece. Each scene chunk loads only on the page that uses it.
 */
export default function SceneMount({ scene, className = "" }: SceneMountProps) {
  if (scene === "core") return <CoreScene className={className} />;
  if (scene === "satellite") return <SatelliteScene className={className} />;
  return <GlobeScene className={className} />;
}
