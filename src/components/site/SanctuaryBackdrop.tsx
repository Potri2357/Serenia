"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

function createSoftOrbTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 96;
  canvas.height = 96;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(48, 48, 0, 48, 48, 48);
    grad.addColorStop(0, "rgba(255, 255, 255, 1)");
    grad.addColorStop(0.28, "rgba(255, 255, 255, 0.85)");
    grad.addColorStop(0.65, "rgba(255, 255, 255, 0.28)");
    grad.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 96, 96);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export function SanctuaryBackdrop() {
  const canvasHostRef = useRef<HTMLDivElement>(null);

  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(40);
  const smoothX = useSpring(pointerX, { stiffness: 55, damping: 22 });
  const smoothY = useSpring(pointerY, { stiffness: 55, damping: 22 });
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

    // Continuously floating & drifting pastel bokeh orbs
    const count = 95;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const vx = new Float32Array(count);
    const vy = new Float32Array(count);
    const phase = new Float32Array(count);

    const palette = [
      new THREE.Color("#B49AE6"),
      new THREE.Color("#8AD3B4"),
      new THREE.Color("#EEA8C2"),
      new THREE.Color("#F4BA98"),
      new THREE.Color("#7B63B8"),
    ];

    const boundX = 11.5;
    const boundY = 7.5;

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * boundX * 2;
      positions[i * 3 + 1] = (Math.random() - 0.5) * boundY * 2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 5;
      vx[i] = (Math.random() - 0.35) * 0.008;
      vy[i] = 0.006 + Math.random() * 0.012; // Gentle upward float
      phase[i] = Math.random() * Math.PI * 2;
      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.78,
      map: orbTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Flowing translucent 3D silk ribbons (visible mesh waves)
    const ribbonConfigs = [
      { color: "#C8B6EE", yBase: -1.4, amp: 0.85, speed: 0.85, opacity: 0.22 },
      { color: "#F2BFD2", yBase: 0.3, amp: 0.7, speed: 0.65, opacity: 0.2 },
      { color: "#B0DFC8", yBase: 2.0, amp: 0.65, speed: 0.75, opacity: 0.2 },
    ];

    const ribbons = ribbonConfigs.map((cfg, idx) => {
      const geo = new THREE.PlaneGeometry(24, 1.35, 64, 4);
      const basePos = Float32Array.from(
        (geo.getAttribute("position") as THREE.BufferAttribute).array as Float32Array
      );
      const mat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: cfg.opacity,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.y = cfg.yBase;
      mesh.position.z = -1.5 - idx * 0.8;
      mesh.rotation.x = -0.18;
      scene.add(mesh);
      return { mesh, geo, mat, basePos, cfg, idx };
    });

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let scrollOffset = 0;

    const onPointerMove = (e: PointerEvent) => {
      targetX = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 1.6;
      targetY = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 1.2;
    };

    const onScroll = () => {
      scrollOffset = window.scrollY * 0.0018;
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
      currentX += (targetX - currentX) * 0.05;
      currentY += (targetY - currentY) * 0.05;

      // Float every bokeh orb smoothly & wrap around bounds
      const posAttr = particleGeo.getAttribute("position") as THREE.BufferAttribute;
      const posArr = posAttr.array as Float32Array;
      for (let i = 0; i < count; i++) {
        const ix = i * 3;
        posArr[ix] += vx[i] + Math.sin(t * 0.6 + phase[i]) * 0.003 + currentX * 0.004;
        posArr[ix + 1] += vy[i] + currentY * -0.003;

        if (posArr[ix + 1] > boundY) posArr[ix + 1] = -boundY;
        if (posArr[ix + 1] < -boundY) posArr[ix + 1] = boundY;
        if (posArr[ix] > boundX) posArr[ix] = -boundX;
        if (posArr[ix] < -boundX) posArr[ix] = boundX;
      }
      posAttr.needsUpdate = true;

      // Undulate 3D silk wave ribbons
      ribbons.forEach((r) => {
        const attr = r.geo.getAttribute("position") as THREE.BufferAttribute;
        const arr = attr.array as Float32Array;
        for (let i = 0; i < arr.length; i += 3) {
          const bx = r.basePos[i];
          const by = r.basePos[i + 1];
          arr[i + 1] =
            by +
            Math.sin(bx * 0.35 + t * r.cfg.speed + r.idx * 1.3 + scrollOffset * 2.2) *
              r.cfg.amp +
            currentY * 0.45;
          arr[i + 2] =
            Math.cos(bx * 0.25 + t * 0.5 + r.idx) * 0.7 + currentX * 0.4;
        }
        attr.needsUpdate = true;
      });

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
      ribbons.forEach((r) => {
        r.geo.dispose();
        r.mat.dispose();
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
      {/* Actively floating pastel aura blobs */}
      <motion.div
        animate={{
          x: ["-4%", "10%", "-2%", "-4%"],
          y: ["-4%", "8%", "12%", "-4%"],
          scale: [1, 1.12, 0.96, 1],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-28 -left-24 h-[520px] w-[520px] rounded-full bg-[#D9CDF0]/65 blur-[100px]"
      />
      <motion.div
        animate={{
          x: ["4%", "-12%", "6%", "4%"],
          y: ["0%", "14%", "-6%", "0%"],
          scale: [1, 0.94, 1.1, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[12%] -right-24 h-[480px] w-[480px] rounded-full bg-[#F6D3DE]/60 blur-[100px]"
      />
      <motion.div
        animate={{
          x: ["-6%", "12%", "-4%", "-6%"],
          y: ["6%", "-10%", "4%", "6%"],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-28 left-[15%] h-[540px] w-[540px] rounded-full bg-[#CFEADF]/65 blur-[110px]"
      />
      <motion.div
        animate={{
          x: ["5%", "-10%", "4%", "5%"],
          y: ["-5%", "10%", "-8%", "-5%"],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[10%] right-[10%] h-[400px] w-[400px] rounded-full bg-[#FBDCCB]/55 blur-[95px]"
      />

      {/* Interactive cursor-following luminous glow */}
      <motion.div
        style={{ left: glowLeft, top: glowTop }}
        className="absolute -translate-x-1/2 -translate-y-1/2 h-[440px] w-[440px] rounded-full bg-radial from-[#D9CDF0]/55 via-[#F6D3DE]/25 to-transparent blur-2xl"
      />

      {/* Three.js WebGL floating bokeh & 3D silk wave ribbons */}
      <div ref={canvasHostRef} className="absolute inset-0" />
    </div>
  );
}
