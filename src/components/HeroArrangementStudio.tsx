"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from "lucide-react";

type PresetId = "arch" | "turbine" | "cascade" | "trio" | "single";

interface ArrangementConfig {
  preset: PresetId;
  count: number;
  length: number;
  width: number;
  thickness: number;
  radius: number;
  arcSpan: number;
  depthSpread: number;
  twist: number;
  pitch: number;
  posX: number;
  posY: number;
  scale: number;
  rotX: number;
  rotY: number;
  rotZ: number;
}

const PRESETS: Record<PresetId, { label: string; config: ArrangementConfig }> = {
  arch: {
    label: "Helical Arch",
    config: {
      preset: "arch",
      count: 12,
      length: 1.45,
      width: 0.92,
      thickness: 0.36,
      radius: 2.15,
      arcSpan: 150,
      depthSpread: 2.1,
      twist: 42,
      pitch: 24,
      posX: -2.4,
      posY: -0.35,
      scale: 1.0,
      rotX: 10,
      rotY: 16,
      rotZ: 0,
    },
  },
  turbine: {
    label: "Radial Turbine",
    config: {
      preset: "turbine",
      count: 20,
      length: 1.85,
      width: 0.85,
      thickness: 0.14,
      radius: 1.75,
      arcSpan: 360,
      depthSpread: 0.0,
      twist: 34,
      pitch: 28,
      posX: -2.95,
      posY: 0.0,
      scale: 1.05,
      rotX: 12,
      rotY: 22,
      rotZ: 0,
    },
  },
  cascade: {
    label: "Diagonal Cascade",
    config: {
      preset: "cascade",
      count: 10,
      length: 1.5,
      width: 0.95,
      thickness: 0.28,
      radius: 2.0,
      arcSpan: 110,
      depthSpread: 2.4,
      twist: 55,
      pitch: 18,
      posX: -2.55,
      posY: -0.1,
      scale: 1.0,
      rotX: 8,
      rotY: 18,
      rotZ: -12,
    },
  },
  trio: {
    label: "Sculptural Trio",
    config: {
      preset: "trio",
      count: 3,
      length: 1.65,
      width: 1.25,
      thickness: 0.65,
      radius: 1.25,
      arcSpan: 130,
      depthSpread: 1.1,
      twist: 48,
      pitch: 22,
      posX: -2.35,
      posY: 0.0,
      scale: 1.08,
      rotX: 16,
      rotY: 24,
      rotZ: 6,
    },
  },
  single: {
    label: "Single Block",
    config: {
      preset: "single",
      count: 1,
      length: 1.85,
      width: 1.85,
      thickness: 0.95,
      radius: 1.5,
      arcSpan: 90,
      depthSpread: 0,
      twist: 0,
      pitch: 0,
      posX: -2.25,
      posY: 0.0,
      scale: 1.12,
      rotX: 22,
      rotY: -28,
      rotZ: 10,
    },
  },
};

function deg2rad(deg: number): number {
  return (deg * Math.PI) / 180;
}

export function HeroArrangementStudio() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [config, setConfig] = useState<ArrangementConfig>(PRESETS.arch.config);
  const [panelOpen, setPanelOpen] = useState(true);
  const [copied, setCopied] = useState(false);

  const sceneRefs = useRef<{
    renderer: THREE.WebGLRenderer;
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    rootGroup: THREE.Group;
    fillMat: THREE.MeshStandardMaterial;
    edgeMat: THREE.LineBasicMaterial;
  } | null>(null);

  const configRef = useRef(config);
  configRef.current = config;

  // Initialize lightweight Three.js previewer once
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      preserveDrawingBuffer: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0xffffff, 0);

    const canvasEl = renderer.domElement;
    canvasEl.style.width = "100%";
    canvasEl.style.height = "100%";
    canvasEl.style.display = "block";
    container.appendChild(canvasEl);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0, 10.5);

    const ambient = new THREE.AmbientLight("#ffffff", 1.1);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight("#ffffff", 1.8);
    keyLight.position.set(4, 7, 8);
    scene.add(keyLight);

    const crimsonRim = new THREE.DirectionalLight("#D73948", 1.6);
    crimsonRim.position.set(-6, -4, 4);
    scene.add(crimsonRim);

    const coolRim = new THREE.DirectionalLight("#38bdf8", 0.7);
    coolRim.position.set(5, -5, -4);
    scene.add(coolRim);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const fillMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#f1f5f9"),
      roughness: 0.16,
      metalness: 0.1,
      transparent: true,
      opacity: 0.74,
    });

    const edgeMat = new THREE.LineBasicMaterial({
      color: new THREE.Color("#0f172a"),
      transparent: true,
      opacity: 0.45,
    });

    sceneRefs.current = {
      renderer,
      scene,
      camera,
      rootGroup,
      fillMat,
      edgeMat,
    };

    const updateSize = () => {
      const width = container.clientWidth || 1000;
      const height = container.clientHeight || 600;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      renderer.render(scene, camera);
    };
    updateSize();

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    // Drag to rotate whole 3D arrangement directly in the hero
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      canvasEl.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;

      setConfig((prev) => ({
        ...prev,
        rotY: Math.round(prev.rotY + dx * 0.35),
        rotX: Math.round(Math.max(-85, Math.min(85, prev.rotX + dy * 0.35))),
      }));
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      try {
        canvasEl.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
    };

    canvasEl.addEventListener("pointerdown", onPointerDown);
    canvasEl.addEventListener("pointermove", onPointerMove);
    canvasEl.addEventListener("pointerup", onPointerUp);
    canvasEl.addEventListener("pointercancel", onPointerUp);

    return () => {
      resizeObserver.disconnect();
      canvasEl.removeEventListener("pointerdown", onPointerDown);
      canvasEl.removeEventListener("pointermove", onPointerMove);
      canvasEl.removeEventListener("pointerup", onPointerUp);
      canvasEl.removeEventListener("pointercancel", onPointerUp);

      rootGroup.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments) {
          obj.geometry.dispose();
        }
      });
      fillMat.dispose();
      edgeMat.dispose();
      renderer.dispose();
      sceneRefs.current = null;

      if (canvasEl.parentNode === container) {
        container.removeChild(canvasEl);
      }
    };
  }, []);

  // Rebuild geometry whenever arrangement parameters change (fast <1ms)
  useEffect(() => {
    const refs = sceneRefs.current;
    if (!refs) return;

    const { rootGroup, fillMat, edgeMat, renderer, scene, camera } = refs;

    // Dispose old meshes cleanly
    while (rootGroup.children.length > 0) {
      const child = rootGroup.children[0];
      child.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments) {
          obj.geometry.dispose();
        }
      });
      rootGroup.remove(child);
    }

    const bevel = Math.min(0.06, Math.min(config.length, config.width, config.thickness) * 0.18);
    const boxGeo = new RoundedBoxGeometry(
      config.length,
      config.width,
      config.thickness,
      2,
      bevel
    );
    const edgesGeo = new THREE.EdgesGeometry(boxGeo, 24);

    const n = Math.max(1, config.count);
    const spanRad = deg2rad(config.arcSpan);
    const twistRad = deg2rad(config.twist);
    const pitchRad = deg2rad(config.pitch);

    for (let i = 0; i < n; i++) {
      const u = n === 1 ? 0.5 : i / (n - 1);
      const itemGroup = new THREE.Group();

      if (config.preset === "single") {
        itemGroup.position.set(0, 0, 0);
      } else if (config.preset === "turbine") {
        const theta = (i / n) * Math.PI * 2;
        itemGroup.position.set(
          config.radius * Math.cos(theta),
          config.radius * Math.sin(theta),
          0
        );
        itemGroup.rotation.order = "ZXY";
        itemGroup.rotation.z = theta + twistRad;
        itemGroup.rotation.x = pitchRad;
      } else if (config.preset === "cascade") {
        itemGroup.position.set(
          (u - 0.5) * config.radius * 1.9,
          (0.5 - u) * config.radius * 1.4,
          (0.5 - u) * config.depthSpread
        );
        itemGroup.rotation.order = "YXZ";
        itemGroup.rotation.z = (u - 0.5) * spanRad * 0.45;
        itemGroup.rotation.y = (u - 0.5) * twistRad;
        itemGroup.rotation.x = pitchRad;
      } else {
        // Helical Arch & Trio
        const startPhi = Math.PI * 0.85;
        const phi = startPhi - u * spanRad;
        itemGroup.position.set(
          config.radius * Math.cos(phi),
          -0.65 + config.radius * Math.sin(phi),
          (0.5 - u) * config.depthSpread
        );
        itemGroup.rotation.order = "ZXY";
        itemGroup.rotation.z = phi - Math.PI * 0.38;
        itemGroup.rotation.y = 0.25 + u * twistRad;
        itemGroup.rotation.x = pitchRad * (1 - u * 0.8);
      }

      const mesh = new THREE.Mesh(boxGeo, fillMat);
      const wire = new THREE.LineSegments(edgesGeo, edgeMat);
      itemGroup.add(mesh);
      itemGroup.add(wire);
      rootGroup.add(itemGroup);
    }

    rootGroup.position.set(config.posX, config.posY, 0);
    rootGroup.scale.setScalar(config.scale);
    rootGroup.rotation.set(
      deg2rad(config.rotX),
      deg2rad(config.rotY),
      deg2rad(config.rotZ),
      "YXZ"
    );

    renderer.render(scene, camera);
  }, [config]);

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(config, null, 2));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored
    }
  };

  const handleDownloadPng = () => {
    const refs = sceneRefs.current;
    if (!refs) return;
    refs.renderer.render(refs.scene, refs.camera);

    // Composite over solid #FFFFFF so exported PNG is ready for final glass render
    const src = refs.renderer.domElement;
    const exportCanvas = document.createElement("canvas");
    exportCanvas.width = src.width;
    exportCanvas.height = src.height;
    const ctx = exportCanvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
    ctx.drawImage(src, 0, 0);

    const link = document.createElement("a");
    link.download = `torob-arrangement-${config.preset}.png`;
    link.href = exportCanvas.toDataURL("image/png");
    link.click();
  };

  return (
    <section className="relative flex min-h-[calc(90svh-4rem)] items-center overflow-hidden border-b border-slate-100 bg-white">
      {/* Full-Hero Lightweight 3D Preview Canvas */}
      <div
        ref={mountRef}
        title="Drag anywhere on the canvas to rotate the 3D arrangement"
        className="absolute inset-0 z-0 cursor-grab touch-none active:cursor-grabbing"
      />

      {/* Real Hero Typography & Search Bar Overlay (non-blocking so canvas drags easily) */}
      <div className="pointer-events-none relative z-10 mx-auto w-full max-w-6xl px-4 py-12 text-right sm:px-6">
        <div className="lg:max-w-[54%]">
          <h1 className="max-w-3xl text-2xl font-extrabold leading-snug tracking-tight text-slate-900 sm:text-4xl sm:leading-tight">
            از ایده یا نقشه تا{" "}
            <span className="text-[#D73948]">کارگاه مناسب ساخت</span>
          </h1>

          <div className="mt-5 max-w-2xl">
            <div className="rounded-lg border border-slate-200 bg-white/95 p-1.5 backdrop-blur-xs">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <div className="relative flex flex-1 items-center">
                  <Search className="mr-3 h-4 w-4 shrink-0 text-slate-400" />
                  <span className="py-2.5 pr-2.5 text-sm text-slate-400">
                    فرز CNC ۵ محور آلومینیوم شمس‌آباد
                  </span>
                </div>
                <div className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-md bg-[#D73948] px-5 text-sm font-bold text-white sm:h-11">
                  <span>جستجو</span>
                  <ArrowLeft className="h-4 w-4" />
                </div>
              </div>
            </div>
          </div>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
            کارگاه و دستگاه مناسب رو پیدا کن، یا ایده‌ات رو بگو تا مسیر ساخت و منتور
            مناسب رو پیشنهاد بدیم.
          </p>
        </div>
      </div>

      {/* Floating Arrangement Studio Controls (LTR for clean numbers/sliders) */}
      <div
        dir="ltr"
        className="fixed bottom-4 right-4 z-50 w-[330px] max-w-[calc(100vw-2rem)] rounded-2xl border border-slate-200 bg-white/95 text-xs text-slate-800 shadow-xl backdrop-blur-md"
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-3.5 py-2.5">
          <div className="flex items-center gap-2 font-bold text-slate-900">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#D73948]" />
            <span>3D Arrangement Studio</span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setConfig(PRESETS[config.preset].config)}
              title="Reset preset"
              className="rounded-md p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setPanelOpen((v) => !v)}
              className="rounded-md border border-slate-200 px-2 py-0.5 text-[11px] font-medium text-slate-600 hover:bg-slate-100"
            >
              {panelOpen ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        {panelOpen && (
          <div className="max-h-[65vh] space-y-3 overflow-y-auto p-3.5">
            {/* Presets */}
            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(PRESETS) as PresetId[]).map((pid) => (
                <button
                  key={pid}
                  type="button"
                  onClick={() => setConfig(PRESETS[pid].config)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    config.preset === pid
                      ? "bg-[#D73948] text-white"
                      : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {PRESETS[pid].label}
                </button>
              ))}
            </div>

            {/* Sliders */}
            <div className="grid grid-cols-2 gap-x-3 gap-y-2">
              <SliderRow
                label="Count"
                value={config.count}
                min={1}
                max={24}
                step={1}
                onChange={(v) => setConfig((p) => ({ ...p, count: v }))}
              />
              <SliderRow
                label="Scale"
                value={config.scale}
                min={0.5}
                max={1.8}
                step={0.02}
                onChange={(v) => setConfig((p) => ({ ...p, scale: v }))}
              />
              <SliderRow
                label="Length"
                value={config.length}
                min={0.4}
                max={2.4}
                step={0.05}
                onChange={(v) => setConfig((p) => ({ ...p, length: v }))}
              />
              <SliderRow
                label="Width"
                value={config.width}
                min={0.3}
                max={2.0}
                step={0.05}
                onChange={(v) => setConfig((p) => ({ ...p, width: v }))}
              />
              <SliderRow
                label="Thickness"
                value={config.thickness}
                min={0.06}
                max={1.2}
                step={0.02}
                onChange={(v) => setConfig((p) => ({ ...p, thickness: v }))}
              />
              <SliderRow
                label="Radius"
                value={config.radius}
                min={0.6}
                max={3.2}
                step={0.05}
                onChange={(v) => setConfig((p) => ({ ...p, radius: v }))}
              />
              <SliderRow
                label="Arc Span °"
                value={config.arcSpan}
                min={30}
                max={360}
                step={5}
                onChange={(v) => setConfig((p) => ({ ...p, arcSpan: v }))}
              />
              <SliderRow
                label="Depth Z"
                value={config.depthSpread}
                min={0}
                max={3.5}
                step={0.1}
                onChange={(v) => setConfig((p) => ({ ...p, depthSpread: v }))}
              />
              <SliderRow
                label="Twist °"
                value={config.twist}
                min={0}
                max={180}
                step={2}
                onChange={(v) => setConfig((p) => ({ ...p, twist: v }))}
              />
              <SliderRow
                label="Pitch °"
                value={config.pitch}
                min={-60}
                max={60}
                step={2}
                onChange={(v) => setConfig((p) => ({ ...p, pitch: v }))}
              />
              <SliderRow
                label="Pos X"
                value={config.posX}
                min={-4.5}
                max={1.5}
                step={0.05}
                onChange={(v) => setConfig((p) => ({ ...p, posX: v }))}
              />
              <SliderRow
                label="Pos Y"
                value={config.posY}
                min={-2.5}
                max={2.5}
                step={0.05}
                onChange={(v) => setConfig((p) => ({ ...p, posY: v }))}
              />
              <SliderRow
                label="Rot X °"
                value={config.rotX}
                min={-85}
                max={85}
                step={1}
                onChange={(v) => setConfig((p) => ({ ...p, rotX: v }))}
              />
              <SliderRow
                label="Rot Y °"
                value={config.rotY}
                min={-180}
                max={180}
                step={1}
                onChange={(v) => setConfig((p) => ({ ...p, rotY: v }))}
              />
            </div>

            <p className="text-[11px] text-slate-500">
              Tip: drag anywhere on the hero to rotate directly, then export PNG or JSON for
              the final crystal render.
            </p>

            {/* Export Actions */}
            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={handleDownloadPng}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-[11px] font-semibold text-white hover:bg-slate-800"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Save Preview PNG</span>
              </button>
              <button
                type="button"
                onClick={handleCopyJson}
                className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>JSON</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function SliderRow({
  label,
  value,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className="block">
      <div className="mb-0.5 flex items-center justify-between text-[11px]">
        <span className="font-medium text-slate-600">{label}</span>
        <span className="font-mono text-slate-900">{value}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-1.5 w-full cursor-pointer accent-[#D73948]"
      />
    </label>
  );
}
