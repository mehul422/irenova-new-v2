"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const EARTH_VERT = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vPosW;

  void main() {
    vUv = uv;
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vPosW = (modelMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const EARTH_FRAG = /* glsl */ `
  uniform sampler2D uDay;
  uniform sampler2D uNight;
  uniform sampler2D uWater;
  uniform vec3 uSunDir;
  uniform float uTime;
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vPosW;

  void main() {
    vec3 normal = normalize(vNormalW);
    vec3 viewDir = normalize(cameraPosition - vPosW);
    vec3 sunDir = normalize(uSunDir);
    float sun = dot(normal, sunDir);

    // Day / night blend across a soft terminator
    float dayMix = smoothstep(-0.12, 0.28, sun);
    vec3 dayCol = texture2D(uDay, vUv).rgb;

    // City lights with a cheap 4-tap glow so they bloom softly
    vec2 px = vec2(0.0016, 0.0016);
    vec3 nightCol = texture2D(uNight, vUv).rgb * 0.55
      + texture2D(uNight, vUv + vec2(px.x, 0.0)).rgb * 0.1125
      + texture2D(uNight, vUv - vec2(px.x, 0.0)).rgb * 0.1125
      + texture2D(uNight, vUv + vec2(0.0, px.y)).rgb * 0.1125
      + texture2D(uNight, vUv - vec2(0.0, px.y)).rgb * 0.1125;
    vec3 cities = nightCol * vec3(1.5, 1.28, 0.9) * (1.0 - dayMix);
    vec3 surface = mix(cities, dayCol, dayMix);

    // Ocean specular sun-glint (water mask drives a tight highlight)
    float water = texture2D(uWater, vUv).r;
    vec3 halfDir = normalize(sunDir + viewDir);
    float spec = pow(max(dot(normal, halfDir), 0.0), 48.0) * water * dayMix;
    surface += vec3(1.0, 0.92, 0.78) * spec * 0.45;

    // Atmospheric scattering rim — blue on the day side, teal at night
    float fresnel = pow(1.0 - clamp(dot(viewDir, normal), 0.0, 1.0), 2.6);
    vec3 dayRim = vec3(0.35, 0.62, 1.0);
    vec3 nightRim = vec3(0.18, 0.91, 0.78);
    vec3 rim = mix(nightRim, dayRim, dayMix) * fresnel * 0.85;

    // Aurora hint near the poles on the night side, gently breathing
    float polar = pow(abs(normal.y), 7.0);
    float flicker = 0.6 + 0.4 * sin(uTime * 0.35 + vUv.x * 14.0);
    vec3 aurora = vec3(0.18, 0.95, 0.72) * polar * (1.0 - dayMix) * 0.35 * flicker;

    // Soft terminator warmth (sunset band)
    float band = smoothstep(-0.18, 0.0, sun) * (1.0 - smoothstep(0.0, 0.22, sun));
    vec3 sunset = vec3(0.9, 0.45, 0.2) * band * 0.25;

    vec3 color = surface + rim + aurora + sunset;
    // Filmic-style curve: lifts mids, rolls off highlights for punch
    color = color / (color + vec3(0.16)) * 1.16;
    gl_FragColor = vec4(color, 1.0);
  }
`;

const ATMO_VERT = /* glsl */ `
  varying vec3 vNormalW;
  varying vec3 vPosW;
  void main() {
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vPosW = (modelMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const ATMO_FRAG = /* glsl */ `
  uniform vec3 uSunDir;
  varying vec3 vNormalW;
  varying vec3 vPosW;
  void main() {
    vec3 normal = normalize(vNormalW);
    vec3 viewDir = normalize(cameraPosition - vPosW);
    float rim = pow(1.0 - abs(dot(viewDir, normal)), 3.2);
    float sun = clamp(dot(normal, normalize(uSunDir)) * 0.5 + 0.5, 0.0, 1.0);
    vec3 color = mix(vec3(0.16, 0.85, 0.72), vec3(0.35, 0.6, 1.0), sun);
    gl_FragColor = vec4(color, rim * 0.55);
  }
`;

const STAR_VERT = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  attribute float aTint;
  varying float vPhase;
  varying float vTint;
  void main() {
    vPhase = aPhase;
    vTint = aTint;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * (140.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`;

const STAR_FRAG = /* glsl */ `
  uniform float uTime;
  varying float vPhase;
  varying float vTint;
  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    float disc = smoothstep(0.5, 0.08, d);
    float twinkle = 0.55 + 0.45 * sin(uTime * (0.6 + vPhase * 1.7) + vPhase * 6.28318);
    vec3 warm = vec3(1.0, 0.96, 0.88);
    vec3 cool = vec3(0.62, 0.88, 1.0);
    vec3 color = mix(warm, cool, vTint);
    gl_FragColor = vec4(color, disc * twinkle * 0.85);
  }
`;

function buildStarfield(count: number): THREE.Points {
  const positions = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);
  const tints = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const r = 7 + Math.random() * 9;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);
    sizes[i] = 0.5 + Math.pow(Math.random(), 2.5) * 2.2;
    phases[i] = Math.random();
    tints[i] = Math.random();
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
  geo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
  geo.setAttribute("aTint", new THREE.BufferAttribute(tints, 1));
  const mat = new THREE.ShaderMaterial({
    vertexShader: STAR_VERT,
    fragmentShader: STAR_FRAG,
    uniforms: { uTime: { value: 0 } },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  return new THREE.Points(geo, mat);
}

/** Soft procedural nebula texture — layered radial plumes on canvas. */
function makeNebulaTexture(rgb: [number, number, number]): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const [r, g, b] = rgb;
  for (let i = 0; i < 26; i++) {
    const x = size * (0.2 + Math.random() * 0.6);
    const y = size * (0.2 + Math.random() * 0.6);
    const rad = size * (0.08 + Math.random() * 0.3);
    const grad = ctx.createRadialGradient(x, y, 0, x, y, rad);
    grad.addColorStop(0, `rgba(${r},${g},${b},${0.05 + Math.random() * 0.09})`);
    grad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  return new THREE.CanvasTexture(canvas);
}

/**
 * Full-bleed cinematic space scene for the hero: photoreal Earth
 * (exact viewport center), GPU starfield, and drifting procedural
 * nebulae — one canvas, one draw loop, no video dependency.
 * Pauses off-screen and honours prefers-reduced-motion.
 */
export default function EarthCanvas({ className = "" }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement>(null);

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
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60);
    camera.position.set(0, 0, 3.7);

    const loader = new THREE.TextureLoader();
    const dayTex = loader.load("/textures/earth-day.jpg");
    const nightTex = loader.load("/textures/earth-night.jpg");
    const cloudTex = loader.load("/textures/earth-clouds.png");
    const waterTex = loader.load("/textures/earth-water.png");
    dayTex.colorSpace = THREE.SRGBColorSpace;
    nightTex.colorSpace = THREE.SRGBColorSpace;
    cloudTex.colorSpace = THREE.SRGBColorSpace;
    dayTex.anisotropy = renderer.capabilities.getMaxAnisotropy();

    const sunDir = new THREE.Vector3(1, 0.35, 0.4).normalize();

    const earthMat = new THREE.ShaderMaterial({
      vertexShader: EARTH_VERT,
      fragmentShader: EARTH_FRAG,
      uniforms: {
        uDay: { value: dayTex },
        uNight: { value: nightTex },
        uWater: { value: waterTex },
        uSunDir: { value: sunDir },
        uTime: { value: 0 },
      },
    });
    const earth = new THREE.Mesh(new THREE.SphereGeometry(1, 96, 96), earthMat);

    const cloudMat = new THREE.MeshBasicMaterial({
      map: cloudTex,
      transparent: true,
      opacity: 0.3,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const clouds = new THREE.Mesh(new THREE.SphereGeometry(1.012, 96, 96), cloudMat);

    const atmoMat = new THREE.ShaderMaterial({
      vertexShader: ATMO_VERT,
      fragmentShader: ATMO_FRAG,
      uniforms: { uSunDir: { value: sunDir } },
      side: THREE.BackSide,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const atmosphere = new THREE.Mesh(new THREE.SphereGeometry(1.16, 64, 64), atmoMat);

    const stars = buildStarfield(reduced ? 400 : 1300);
    const starMat = stars.material as THREE.ShaderMaterial;

    // Deep-space nebulae: three big additive billboards drifting slowly
    const nebulae: THREE.Mesh[] = [];
    const nebulaTextures: THREE.CanvasTexture[] = [];
    const nebulaSpecs: { rgb: [number, number, number]; pos: [number, number, number]; scale: number }[] = [
      { rgb: [46, 232, 200], pos: [-5.5, 2.6, -9], scale: 13 },
      { rgb: [60, 110, 235], pos: [6, -2.2, -10], scale: 15 },
      { rgb: [130, 80, 220], pos: [1.5, 3.8, -11], scale: 11 },
    ];
    for (const spec of nebulaSpecs) {
      const tex = makeNebulaTexture(spec.rgb);
      nebulaTextures.push(tex);
      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        opacity: 0.55,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(spec.scale, spec.scale), mat);
      mesh.position.set(...spec.pos);
      mesh.rotation.z = Math.random() * Math.PI;
      nebulae.push(mesh);
      scene.add(mesh);
    }

    const group = new THREE.Group();
    group.add(earth, clouds, atmosphere);
    group.rotation.z = THREE.MathUtils.degToRad(-8); // axial tilt feel
    scene.add(group, stars);

    // Pointer parallax targets
    let targetRx = 0;
    let targetRy = 0;
    const onPointer = (e: PointerEvent) => {
      targetRy = (e.clientX / window.innerWidth - 0.5) * 0.22;
      targetRx = (e.clientY / window.innerHeight - 0.5) * 0.12;
    };
    if (!reduced) window.addEventListener("pointermove", onPointer, { passive: true });

    const resize = () => {
      const { width, height } = mount.getBoundingClientRect();
      if (width === 0 || height === 0) return;
      renderer.setSize(width, height, false);
      const aspect = width / height;
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
      // Fit the Earth to the limiting axis: height on landscape,
      // width (with halo margin) on portrait — always fully in frame.
      const halfTan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      const zForWidth = 1.38 / (halfTan * aspect);
      camera.position.z = THREE.MathUtils.clamp(zForWidth, 3.7, 8.5);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(mount);
    resize();

    let raf = 0;
    let visible = true;
    const clock = new THREE.Clock();

    const render = () => {
      const t = clock.getElapsedTime();
      earthMat.uniforms.uTime.value = t;
      starMat.uniforms.uTime.value = t;
      sunDir.set(Math.cos(t * 0.02 + 0.8), 0.35, Math.sin(t * 0.02 + 0.8)).normalize();
      earth.rotation.y = t * 0.018;
      clouds.rotation.y = t * 0.026;
      stars.rotation.y = t * 0.004;
      nebulae.forEach((n, i) => {
        n.rotation.z += 0.00012 * (i % 2 === 0 ? 1 : -1);
        n.position.x += Math.sin(t * 0.05 + i * 2.1) * 0.0006;
      });
      group.rotation.x += (targetRx - group.rotation.x) * 0.04;
      group.rotation.y += (targetRy - group.rotation.y) * 0.04;
      stars.rotation.x = -group.rotation.x * 0.4;
      stars.rotation.z = -group.rotation.y * 0.25;
      renderer.render(scene, camera);
    };

    const loop = () => {
      render();
      raf = requestAnimationFrame(loop);
    };

    if (reduced) {
      render();
    } else {
      raf = requestAnimationFrame(loop);
    }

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
      window.removeEventListener("pointermove", onPointer);
      earthMat.dispose();
      cloudMat.dispose();
      atmoMat.dispose();
      starMat.dispose();
      earth.geometry.dispose();
      clouds.geometry.dispose();
      atmosphere.geometry.dispose();
      stars.geometry.dispose();
      nebulae.forEach((n) => {
        (n.material as THREE.Material).dispose();
        n.geometry.dispose();
      });
      nebulaTextures.forEach((t) => t.dispose());
      dayTex.dispose();
      nightTex.dispose();
      cloudTex.dispose();
      waterTex.dispose();
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} aria-hidden className={`pointer-events-none ${className}`} />;
}
