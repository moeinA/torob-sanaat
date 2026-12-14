"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

function createIndustrialRoughnessTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "rgb(20, 20, 20)";
    ctx.fillRect(0, 0, size, size);

    // Subtle machined micro-grain so surfaces feel slightly raw and industrial
    const imgData = ctx.getImageData(0, 0, size, size);
    const data = imgData.data;
    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < data.length; i += 4) {
      const grain = 16 + Math.floor(rand() * 28);
      data[i] = grain;
      data[i + 1] = grain;
      data[i + 2] = grain;
      data[i + 3] = 255;
    }
    ctx.putImageData(imgData, 0, 0);

    // Faint brushed machining lines
    ctx.strokeStyle = "rgba(55, 55, 55, 0.25)";
    ctx.lineWidth = 1;
    for (let y = 0; y < size; y += 6) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(size, y);
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 2);
  return texture;
}

function createRefractionBackdropTexture(): THREE.CanvasTexture {
  const width = 1024;
  const height = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.clearRect(0, 0, width, height);

    // Bold dark slate and Torob crimson industrial graphic behind the glass cube
    // so thick glass bevels bend and refract strong high-contrast shapes.
    ctx.save();
    ctx.translate(width / 2, height / 2);

    // Subtle precision coordinate grid lines
    ctx.strokeStyle = "rgba(15, 23, 42, 0.08)";
    ctx.lineWidth = 2;
    for (let offset = -240; offset <= 240; offset += 80) {
      ctx.beginPath();
      ctx.moveTo(offset, -280);
      ctx.lineTo(offset, 280);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(-280, offset);
      ctx.lineTo(280, offset);
      ctx.stroke();
    }

    // Bold crimson industrial diagonal bar
    ctx.fillStyle = "#D73948";
    ctx.fillRect(-230, -84, 460, 56);

    // Bold charcoal structural bar
    ctx.fillStyle = "#0F172A";
    ctx.fillRect(-190, 20, 380, 44);

    // Outlined industrial precision rectangle
    ctx.strokeStyle = "#0F172A";
    ctx.lineWidth = 5;
    ctx.strokeRect(-140, -150, 280, 300);

    // Corner registration crosshairs
    ctx.strokeStyle = "#D73948";
    ctx.lineWidth = 4;
    const arm = 18;
    const corners = [
      [-180, -180],
      [180, -180],
      [-180, 180],
      [180, 180],
    ];
    for (const [cx, cy] of corners) {
      ctx.beginPath();
      ctx.moveTo(cx - arm, cy);
      ctx.lineTo(cx + arm, cy);
      ctx.moveTo(cx, cy - arm);
      ctx.lineTo(cx, cy + arm);
      ctx.stroke();
    }
    ctx.restore();

    // Soft radial alpha mask so nothing looks like a harsh box on pure white
    ctx.globalCompositeOperation = "destination-in";
    const mask = ctx.createRadialGradient(
      width / 2,
      height / 2,
      120,
      width / 2,
      height / 2,
      440
    );
    mask.addColorStop(0, "rgba(0,0,0,1)");
    mask.addColorStop(0.65, "rgba(0,0,0,0.85)");
    mask.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = mask;
    ctx.fillRect(0, 0, width, height);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createStudioEnvironment(renderer: THREE.WebGLRenderer): THREE.WebGLRenderTarget {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color("#f1f5f9");

  const addPanel = (
    color: string,
    intensity: number,
    w: number,
    h: number,
    pos: [number, number, number],
    lookAt: [number, number, number] = [0, 0, 0]
  ) => {
    const geom = new THREE.PlaneGeometry(w, h);
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(intensity),
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geom, mat);
    mesh.position.set(...pos);
    mesh.lookAt(...lookAt);
    envScene.add(mesh);
  };

  // Bright neutral white studio softboxes
  addPanel("#ffffff", 3.4, 14, 8, [0, 9, 4]);
  addPanel("#ffffff", 2.8, 12, 10, [8, 3, 6]);
  addPanel("#f8fafc", 2.2, 12, 10, [-8, -2, 6]);

  // Torob Crimson rim & bevel strips
  addPanel("#ff2a3d", 5.2, 3.2, 14, [-6.5, 4, -2]);
  addPanel("#d73948", 4.6, 12, 2.6, [3, -6.5, 1]);
  addPanel("#ff5c6c", 3.5, 2.2, 12, [6.5, 5, -3]);

  // Deep slate contrast flags to give glass crisp dark bevel outlines
  addPanel("#090d16", 1.0, 4.5, 14, [-7.5, -1, 2]);
  addPanel("#0f172a", 1.0, 14, 3.5, [0, -8, -3]);
  addPanel("#0f172a", 1.0, 3.5, 14, [7.5, -2, 1]);

  const target = pmrem.fromScene(envScene, 0.035);
  pmrem.dispose();

  envScene.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.geometry.dispose();
      if (Array.isArray(obj.material)) {
        obj.material.forEach((m) => m.dispose());
      } else {
        obj.material.dispose();
      }
    }
  });

  return target;
}

export function IndustrialGlassCube() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglReady(false);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);

    const canvasEl = renderer.domElement;
    canvasEl.style.width = "100%";
    canvasEl.style.height = "100%";
    canvasEl.style.display = "block";
    container.appendChild(canvasEl);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0.15, 6.2);

    const envTarget = createStudioEnvironment(renderer);
    scene.environment = envTarget.texture;

    // Subtle key & crimson rim lights
    const keyLight = new THREE.DirectionalLight("#ffffff", 2.2);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const crimsonRim = new THREE.DirectionalLight("#ff2d42", 2.8);
    crimsonRim.position.set(-5, -3, 2);
    scene.add(crimsonRim);

    const coolRim = new THREE.DirectionalLight("#e2e8f0", 1.2);
    coolRim.position.set(4, -4, -3);
    scene.add(coolRim);

    // Refractive graphic backdrop inside the scene behind the cube
    const backdropTexture = createRefractionBackdropTexture();
    const backdropGeo = new THREE.PlaneGeometry(5.0, 5.0);
    const backdropMat = new THREE.MeshBasicMaterial({
      map: backdropTexture,
      transparent: true,
      depthWrite: false,
    });
    const backdropPlane = new THREE.Mesh(backdropGeo, backdropMat);
    backdropPlane.position.set(0, 0, -2.0);
    scene.add(backdropPlane);

    // Solid optical industrial glass cube with crisp machined bevels
    const roughnessTex = createIndustrialRoughnessTexture();
    const cubeGeo = new RoundedBoxGeometry(2.15, 2.15, 2.15, 10, 0.22);
    const cubeMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#ffffff"),
      transmission: 1,
      opacity: 1,
      transparent: true,
      ior: 1.52,
      thickness: 2.6,
      dispersion: 5.5,
      roughness: 0.08,
      roughnessMap: roughnessTex,
      bumpMap: roughnessTex,
      bumpScale: 0.0035,
      metalness: 0,
      clearcoat: 1,
      clearcoatRoughness: 0.04,
      envMapIntensity: 1.6,
      attenuationColor: new THREE.Color("#ffd4d9"),
      attenuationDistance: 4.8,
      specularIntensity: 1.0,
    });

    const cubeMesh = new THREE.Mesh(cubeGeo, cubeMat);
    cubeMesh.rotation.set(0.38, -0.52, 0.14);
    scene.add(cubeMesh);

    const updateSize = () => {
      const width = container.clientWidth || 360;
      const height = container.clientHeight || 360;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    updateSize();

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    // Pointer hover tilt & drag-to-spin interaction
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let dragVelX = 0;
    let dragVelY = 0;
    let hoverTargetX = 0;
    let hoverTargetY = 0;
    let hoverCurrentX = 0;
    let hoverCurrentY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      canvasEl.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
      hoverTargetY = nx * 0.22;
      hoverTargetX = ny * 0.18;

      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;

      dragVelY = dx * 0.0085;
      dragVelX = dy * 0.0085;
      cubeMesh.rotation.y += dragVelY;
      cubeMesh.rotation.x += dragVelX;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      try {
        canvasEl.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer already released
      }
    };

    const onPointerLeave = () => {
      hoverTargetX = 0;
      hoverTargetY = 0;
    };

    canvasEl.addEventListener("pointerdown", onPointerDown);
    canvasEl.addEventListener("pointermove", onPointerMove);
    canvasEl.addEventListener("pointerup", onPointerUp);
    canvasEl.addEventListener("pointercancel", onPointerUp);
    canvasEl.addEventListener("pointerleave", onPointerLeave);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let elapsed = 0;
    let lastTime = performance.now();

    const animate = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      if (!isDragging) {
        cubeMesh.rotation.y += dragVelY;
        cubeMesh.rotation.x += dragVelX;
        dragVelX *= 0.92;
        dragVelY *= 0.92;

        if (!prefersReducedMotion) {
          cubeMesh.rotation.y += dt * 0.28;
          cubeMesh.rotation.x += Math.sin(elapsed * 0.65) * dt * 0.06;
          cubeMesh.position.y = Math.sin(elapsed * 1.1) * 0.08;
        }
      }

      hoverCurrentX += (hoverTargetX - hoverCurrentX) * 0.08;
      hoverCurrentY += (hoverTargetY - hoverCurrentY) * 0.08;
      camera.position.x = hoverCurrentY * 0.8;
      camera.position.y = 0.15 - hoverCurrentX * 0.7;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      canvasEl.removeEventListener("pointerdown", onPointerDown);
      canvasEl.removeEventListener("pointermove", onPointerMove);
      canvasEl.removeEventListener("pointerup", onPointerUp);
      canvasEl.removeEventListener("pointercancel", onPointerUp);
      canvasEl.removeEventListener("pointerleave", onPointerLeave);

      cubeGeo.dispose();
      cubeMat.dispose();
      roughnessTex.dispose();
      backdropGeo.dispose();
      backdropMat.dispose();
      backdropTexture.dispose();
      envTarget.dispose();
      renderer.dispose();

      if (canvasEl.parentNode === container) {
        container.removeChild(canvasEl);
      }
    };
  }, []);

  if (!webglReady) {
    return (
      <div className="flex h-[300px] w-full items-center justify-center sm:h-[360px] lg:h-[430px]">
        <div className="h-48 w-48 rotate-12 rounded-3xl border border-[#D73948]/30 bg-gradient-to-br from-white via-rose-50 to-slate-100 shadow-lg" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-label="نمای سه‌بعدی مکعب شیشه‌ای صنعتی — برای چرخاندن بکشید"
      title="برای چرخاندن مکعب بکشید"
      className="relative h-[300px] w-full cursor-grab touch-none select-none active:cursor-grabbing sm:h-[360px] lg:h-[430px]"
    />
  );
}
