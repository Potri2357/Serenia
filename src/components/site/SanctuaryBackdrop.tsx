"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

function createSoftOrbTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, "rgba(255, 255, 255, 1)");
    grad.addColorStop(0.35, "rgba(255, 255, 255, 0.7)");
    grad.addColorStop(0.7, "rgba(255, 255, 255, 0.18)");
    grad.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export function SanctuaryBackdrop() {
  const canvasHostRef = useRef<HTMLDivElement>(null);

  // Interactive pointer glow using Motion springs
  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(35);
  const smoothX = useSpring(pointerX, { stiffness: 45, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 45, damping: 24 });
  const glowLeft = useTransform(smoothX, (v) => `${v}%`);
  const glowTop = useTransform(smoothY, (v) => `${v}%`);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointerX.set((e.clientX / Math.max(window.innerWidth, 1)) * 100);
      pointerY.set((e.clientY / Math.max(window.innerHeight, 1)) * 100);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [pointerX, pointerY]);

  useEffect(() => {
    const container = canvasHostRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      52,
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.1,
      100
    );
    camera.position.z = 9;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const orbTexture = createSoftOrbTexture();

    // Luminous soft bokeh particles
    const count = 85;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    const palette = [
      new THREE.Color("#C9B8EB"),
      new THREE.Color("#B4DFC9"),
      new THREE.Color("#F4C0D2"),
      new THREE.Color("#F7CCB5"),
      new THREE.Color("#7B63B8"),
    ];

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 13;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
      speeds[i] = 0.3 + Math.random() * 0.7;
      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.48,
      map: orbTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Flowing 3D harmonic wave ribbons
    const waveConfigs = [
      { color: "#C6B4EA", yOffset: -1.2, amp: 0.55, freq: 0.45, opacity: 0.32 },
      { color: "#F1C4D5", yOffset: 0.4, amp: 0.45, freq: 0.35, opacity: 0.28 },
      { color: "#B8E1CC", yOffset: 1.8, amp: 0.4, freq: 0.5, opacity: 0.28 },
    ];

    const waveSegments = 80;
    const waves = waveConfigs.map((cfg) => {
      const geo = new THREE.BufferGeometry();
      const pts = new Float32Array((waveSegments + 1) * 3);
      geo.setAttribute("position", new THREE.BufferAttribute(pts, 3));
      const mat = new THREE.LineBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: cfg.opacity,
      });
      const line = new THREE.Line(geo, mat);
      scene.add(line);
      return { line, geo, mat, cfg };
    });

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let scrollFactor = 0;

    const onPointerMove = (e: PointerEvent) => {
      targetX = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 1.4;
      targetY = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 1.0;
    };

    const onScroll = () => {
      scrollFactor = window.scrollY * 0.0012;
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / Math.max(window.innerHeight, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (document.visibilityState === "hidden") return;

      const t = clock.getElapsedTime();
      currentX += (targetX - currentX) * 0.04;
      currentY += (targetY - currentY) * 0.04;

      if (!prefersReduced) {
        particles.rotation.y = t * 0.025 + currentX * 0.25;
        particles.rotation.x = -currentY * 0.18 + scrollFactor * 0.3;

        waves.forEach((w, idx) => {
          const attr = w.geo.getAttribute("position") as THREE.BufferAttribute;
          const arr = attr.array as Float32Array;
          for (let i = 0; i <= waveSegments; i++) {
            const x = (i / waveSegments - 0.5) * 22;
            const y =
              w.cfg.yOffset +
              Math.sin(x * w.cfg.freq + t * 0.55 + idx * 1.4 + scrollFactor * 2) *
                w.cfg.amp +
              currentY * (0.4 + idx * 0.12);
            const z =
              Math.cos(x * 0.3 + t * 0.4 + idx) * 0.6 + currentX * 0.3;
            arr[i * 3] = x;
            arr[i * 3 + 1] = y;
            arr[i * 3 + 2] = z;
          }
          attr.needsUpdate = true;
        });
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      orbTexture.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      waves.forEach((w) => {
        w.geo.dispose();
        w.mat.dispose();
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#FBF8FC]"
    >
      {/* Drifting soft pastel mesh blobs */}
      <motion.div
        animate={{ x: [0, 36, -18, 0], y: [0, -24, 18, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-32 -left-24 h-[480px] w-[480px] rounded-full bg-[#D9CDF0]/55 blur-[110px]"
      />
      <motion.div
        animate={{ x: [0, -32, 22, 0], y: [0, 28, -20, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[18%] -right-24 h-[440px] w-[440px] rounded-full bg-[#F6D3DE]/50 blur-[110px]"
      />
      <motion.div
        animate={{ x: [0, 24, -26, 0], y: [0, -20, 24, 0] }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-32 left-[20%] h-[500px] w-[500px] rounded-full bg-[#CFEADF]/55 blur-[120px]"
      />
      <motion.div
        animate={{ x: [0, -20, 16, 0], y: [0, 18, -14, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[15%] right-[15%] h-[360px] w-[360px] rounded-full bg-[#FBDCCB]/45 blur-[100px]"
      />

      {/* Interactive cursor-following luminous glow */}
      <motion.div
        style={{ left: glowLeft, top: glowTop }}
        className="absolute -translate-x-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full bg-radial from-[#D9CDF0]/45 via-[#F6D3DE]/20 to-transparent blur-2xl"
      />

      {/* Three.js WebGL particles & harmonic waves */}
      <div ref={canvasHostRef} className="absolute inset-0" />
    </div>
  );
}
