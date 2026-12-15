"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

// Finalized arrangement (from /studio) — shape stays exactly the same.
const BLADE_COUNT = 21;
const BLADE_LENGTH = 1.6;
const BLADE_WIDTH = 0.75;
const BLADE_THICKNESS = 0.12;
const BLADE_BEVEL = 0.018;
const RING_RADIUS = 2.25;
// Keeps the ring's overall footprint the same as the original 1.75 radius layout.
const FOOTPRINT_COMPENSATION = (1.75 + BLADE_LENGTH / 2) / (RING_RADIUS + BLADE_LENGTH / 2);
const BLADE_TWIST_DEG = 12;
const BLADE_PITCH_DEG = 34;

const TILT_X_DEG = 18;
const TILT_Y_DEG = 6;
const CAMERA_FOV_DEG = 34;
const CAMERA_Z = 10.5;
const SPIN_RAD_PER_SEC = 0.15;

function deg2rad(deg: number): number {
  return (deg * Math.PI) / 180;
}

const VERTEX_SHADER = /* glsl */ `
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vLocalNormal;
  varying vec3 vLocalPos;
  varying vec3 vAxisX;
  varying vec3 vAxisY;
  varying vec3 vAxisZ;

  void main() {
    #ifdef USE_INSTANCING
      mat4 worldMat = modelMatrix * instanceMatrix;
    #else
      mat4 worldMat = modelMatrix;
    #endif

    mat3 m = mat3(worldMat);
    vAxisX = normalize(m[0]);
    vAxisY = normalize(m[1]);
    vAxisZ = normalize(m[2]);

    vec4 worldPosition = worldMat * vec4(position, 1.0);
    vWorldPos = worldPosition.xyz;
    vWorldNormal = normalize(m * normal);
    vLocalNormal = normal;
    vLocalPos = position;

    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

// Shared GLSL: soft studio environment + optical lens normal.
const SHARED_GLSL = /* glsl */ `
  uniform vec3 uHalfSize;

  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vLocalNormal;
  varying vec3 vLocalPos;
  varying vec3 vAxisX;
  varying vec3 vAxisY;
  varying vec3 vAxisZ;

  float band(vec3 d, vec3 axis, float offset, float width) {
    float x = (dot(d, normalize(axis)) - offset) / width;
    return exp(-x * x);
  }

  // Soft photographic studio, fixed in world space. Thin dark bands are what
  // the spectral dispersion splits into the rainbow fringes of real thick glass.
  vec3 sampleEnv(vec3 rawDir) {
    vec3 d = normalize(rawDir);

    float up = d.y * 0.5 + 0.5;
    vec3 col = mix(vec3(0.78, 0.79, 0.81), vec3(1.0), smoothstep(0.12, 0.82, up));

    // Soft bright softboxes
    col += vec3(0.30) * pow(max(dot(d, normalize(vec3(-0.45, 0.75, 0.5))), 0.0), 10.0);
    col += vec3(0.22) * pow(max(dot(d, normalize(vec3(0.7, 0.2, 0.65))), 0.0), 14.0);

    // Thin dark studio flags / horizon lines
    col *= 1.0 - 0.86 * band(d, vec3(0.25, 1.0, 0.15), -0.05, 0.085);
    col *= 1.0 - 0.72 * band(d, vec3(1.0, -0.15, 0.3), 0.10, 0.06);
    col *= 1.0 - 0.66 * band(d, vec3(-0.55, 0.35, -0.75), 0.0, 0.05);
    col *= 1.0 - 0.55 * band(d, vec3(0.2, -0.6, 1.0), 0.45, 0.07);

    // Cool violet & warm amber zones (iridescent feel)
    col = mix(col, col * vec3(0.52, 0.50, 1.0),
      0.42 * smoothstep(0.45, 0.95, dot(d, normalize(vec3(-0.7, -0.35, 0.6)))));
    col = mix(col, col * vec3(1.0, 0.80, 0.42),
      0.38 * smoothstep(0.50, 0.95, dot(d, normalize(vec3(0.55, 0.55, 0.62)))));

    // Just a bit of Torob crimson (#D73948)
    float red = smoothstep(0.66, 0.96, dot(d, normalize(vec3(0.78, -0.38, 0.5))));
    col = mix(col, vec3(0.843, 0.224, 0.282), red * 0.72);

    return clamp(col, 0.0, 1.0);
  }

  // Optical-only lens curvature: the silhouette stays a sharp rectangular slab,
  // but the faces and edges bend light like thick polished glass.
  vec3 lensNormal(out vec3 flatN) {
    vec3 ln = normalize(vLocalNormal);
    vec3 p = clamp(vLocalPos / uHalfSize, -1.0, 1.0);

    vec3 bend = vec3(0.0);
    bend += abs(ln.z) * vec3(p.x * 0.30, p.y * 0.66, 0.0);
    bend += abs(ln.y) * vec3(p.x * 0.15, 0.0, p.z * 0.95);
    bend += abs(ln.x) * vec3(0.0, p.y * 0.35, p.z * 0.95);
    vec3 pn = normalize(ln + bend);

    flatN = normalize(vWorldNormal);
    vec3 N = normalize(pn.x * vAxisX + pn.y * vAxisY + pn.z * vAxisZ);

    vec3 V = normalize(cameraPosition - vWorldPos);
    float nv = dot(N, V);
    if (nv < 0.03) {
      N = normalize(N + V * (0.03 - nv));
    }
    return N;
  }
`;

const GLASS_FRAGMENT_SHADER = /* glsl */ `
  ${SHARED_GLSL}

  const int SAMPLES = 7;

  void main() {
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 I = -V;
    vec3 flatN;
    vec3 N = lensNormal(flatN);

    // Mirrored curvature for the back surface (biconvex lens approximation)
    vec3 Nb = normalize(2.0 * dot(N, flatN) * flatN - N);

    vec3 accum = vec3(0.0);
    vec3 wsum = vec3(0.0);

    for (int i = 0; i < SAMPLES; i++) {
      float t = float(i) / float(SAMPLES - 1);
      float ior = mix(1.40, 1.80, t);

      // Spectral weights: low IOR -> red, mid -> green, high -> blue/violet
      vec3 w = vec3(
        max(0.0, 1.0 - abs(t - 0.0) * 2.0),
        max(0.0, 1.0 - abs(t - 0.5) * 2.0),
        max(0.0, 1.0 - abs(t - 1.0) * 2.0)
      );
      w.r += 0.25 * max(0.0, 1.0 - abs(t - 1.0) * 3.0); // violet tail

      vec3 r1 = refract(I, N, 1.0 / ior);
      vec3 r2 = refract(r1, Nb, ior);
      vec3 s;
      if (dot(r2, r2) < 0.0001) {
        // Total internal reflection -> darker, richer internal bounce
        s = sampleEnv(reflect(r1, Nb)) * 0.62;
      } else {
        s = sampleEnv(r2);
      }

      accum += s * w;
      wsum += w;
    }

    vec3 transmitted = accum / wsum;
    vec3 reflected = sampleEnv(reflect(I, N));

    float NdotV = clamp(dot(N, V), 0.0, 1.0);
    float F = 0.04 + 0.96 * pow(1.0 - NdotV, 5.0);
    vec3 col = mix(transmitted, reflected, clamp(F * 1.15, 0.0, 1.0));

    // Saturation lift so dispersion reads like the reference glass
    float lum = dot(col, vec3(0.299, 0.587, 0.114));
    col = mix(vec3(lum), col, 1.55);
    col = clamp(col * 1.06, 0.0, 1.0);

    // Multiply onto the white hero (order-independent across overlapping slabs)
    gl_FragColor = vec4(mix(vec3(1.0), col, 0.94), 1.0);
  }
`;

const SPECULAR_FRAGMENT_SHADER = /* glsl */ `
  ${SHARED_GLSL}

  void main() {
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 flatN;
    vec3 N = lensNormal(flatN);

    vec3 L1 = normalize(vec3(-0.45, 0.75, 0.5));
    vec3 L2 = normalize(vec3(0.7, 0.2, 0.65));
    vec3 L3 = normalize(vec3(0.1, -0.7, 0.7));

    float s1 = pow(max(dot(N, normalize(L1 + V)), 0.0), 220.0) * 0.95;
    float s2 = pow(max(dot(N, normalize(L2 + V)), 0.0), 120.0) * 0.55;
    float s3 = pow(max(dot(N, normalize(L3 + V)), 0.0), 160.0) * 0.35;

    float fres = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 2.5);
    float spec = (s1 + s2 + s3) * (0.55 + 0.45 * fres);

    gl_FragColor = vec4(vec3(spec), 1.0);
  }
`;

export function IndustrialGlassCube() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.setClearColor(0xffffff, 1);

    const canvasEl = renderer.domElement;
    canvasEl.style.width = "100%";
    canvasEl.style.height = "100%";
    canvasEl.style.display = "block";
    canvasEl.className = "mix-blend-multiply";
    container.appendChild(canvasEl);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(CAMERA_FOV_DEG, 1, 0.1, 60);
    camera.position.set(0, 0, CAMERA_Z);

    const tiltGroup = new THREE.Group();
    tiltGroup.rotation.set(deg2rad(TILT_X_DEG), deg2rad(TILT_Y_DEG), 0);
    scene.add(tiltGroup);

    const spinGroup = new THREE.Group();
    tiltGroup.add(spinGroup);

    const slabGeo = new RoundedBoxGeometry(
      BLADE_LENGTH,
      BLADE_WIDTH,
      BLADE_THICKNESS,
      3,
      BLADE_BEVEL
    );

    const halfSize = new THREE.Vector3(
      BLADE_LENGTH / 2,
      BLADE_WIDTH / 2,
      BLADE_THICKNESS / 2
    );

    const glassMat = new THREE.ShaderMaterial({
      uniforms: { uHalfSize: { value: halfSize } },
      vertexShader: VERTEX_SHADER,
      fragmentShader: GLASS_FRAGMENT_SHADER,
      side: THREE.FrontSide,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      blending: THREE.CustomBlending,
      blendEquation: THREE.AddEquation,
      blendSrc: THREE.ZeroFactor,
      blendDst: THREE.SrcColorFactor,
    });

    const specMat = new THREE.ShaderMaterial({
      uniforms: { uHalfSize: { value: halfSize } },
      vertexShader: VERTEX_SHADER,
      fragmentShader: SPECULAR_FRAGMENT_SHADER,
      side: THREE.FrontSide,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const glassMesh = new THREE.InstancedMesh(slabGeo, glassMat, BLADE_COUNT);
    const specMesh = new THREE.InstancedMesh(slabGeo, specMat, BLADE_COUNT);
    glassMesh.renderOrder = 1;
    specMesh.renderOrder = 2;

    const dummy = new THREE.Object3D();
    dummy.rotation.order = "ZXY";
    const twistRad = deg2rad(BLADE_TWIST_DEG);
    const pitchRad = deg2rad(BLADE_PITCH_DEG);

    for (let i = 0; i < BLADE_COUNT; i++) {
      const theta = (i / BLADE_COUNT) * Math.PI * 2;
      dummy.position.set(
        RING_RADIUS * Math.cos(theta),
        RING_RADIUS * Math.sin(theta),
        0
      );
      dummy.rotation.set(pitchRad, 0, theta + twistRad);
      dummy.updateMatrix();
      glassMesh.setMatrixAt(i, dummy.matrix);
      specMesh.setMatrixAt(i, dummy.matrix);
    }
    glassMesh.instanceMatrix.needsUpdate = true;
    specMesh.instanceMatrix.needsUpdate = true;

    spinGroup.add(glassMesh, specMesh);

    const halfH = CAMERA_Z * Math.tan(deg2rad(CAMERA_FOV_DEG * 0.5));
    const updateSize = () => {
      const width = container.clientWidth || 1000;
      const height = container.clientHeight || 600;
      const aspect = width / height;
      const halfW = halfH * aspect;

      camera.aspect = aspect;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);

      const responsiveScale =
        Math.min(1.68, halfW * 0.315) * FOOTPRINT_COMPENSATION;
      tiltGroup.scale.setScalar(responsiveScale);
      tiltGroup.position.set(-halfW - 0.45, -0.35, 0);

      renderer.render(scene, camera);
    };

    updateSize();
    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId: number | null = null;
    let isVisible = true;
    let prevTime = performance.now();

    const tick = (now: number) => {
      rafId = null;
      if (!isVisible || document.hidden || prefersReducedMotion) return;

      const delta = Math.min(0.05, (now - prevTime) * 0.001);
      prevTime = now;

      spinGroup.rotation.z -= delta * SPIN_RAD_PER_SEC;
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (prefersReducedMotion || !isVisible || document.hidden || rafId !== null) {
        return;
      }
      prevTime = performance.now();
      rafId = requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(container);

    startLoop();

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);

      slabGeo.dispose();
      glassMat.dispose();
      specMat.dispose();
      renderer.dispose();

      if (canvasEl.parentNode === container) {
        container.removeChild(canvasEl);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none relative h-full w-full overflow-hidden select-none"
    />
  );
}
