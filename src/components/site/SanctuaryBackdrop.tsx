"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import * as THREE from "three";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

function createMeditationSymbolTexture(): THREE.CanvasTexture {
  const size = 768;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const cx = size / 2;
    const cy = size / 2 + 16;

    // Soft outer halo glow behind meditation symbol
    const halo = ctx.createRadialGradient(cx, cy - 28, 30, cx, cy - 28, 340);
    halo.addColorStop(0, "rgba(217, 205, 240, 0.62)");
    halo.addColorStop(0.55, "rgba(246, 211, 222, 0.28)");
    halo.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy - 28, 340, 0, Math.PI * 2);
    ctx.fill();

    // Outer sacred circle arc
    ctx.strokeStyle = "rgba(94, 71, 154, 0.34)";
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(cx, cy - 12, 290, 0.22 * Math.PI, 0.78 * Math.PI, true);
    ctx.stroke();

    // Lotus petals framing the meditating person
    const drawPetal = (
      angle: number,
      len: number,
      wid: number,
      fill: string,
      stroke: string
    ) => {
      ctx.save();
      ctx.translate(cx, cy + 125);
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-wid, -len * 0.4, -wid * 0.7, -len * 0.85, 0, -len);
      ctx.bezierCurveTo(wid * 0.7, -len * 0.85, wid, -len * 0.4, 0, 0);
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 2.2;
      ctx.stroke();
      ctx.restore();
    };

    drawPetal(-0.66, 225, 62, "rgba(207, 234, 223, 0.42)", "rgba(63, 143, 107, 0.28)");
    drawPetal(0.66, 225, 62, "rgba(207, 234, 223, 0.42)", "rgba(63, 143, 107, 0.28)");
    drawPetal(-0.34, 265, 74, "rgba(246, 211, 222, 0.52)", "rgba(176, 68, 106, 0.26)");
    drawPetal(0.34, 265, 74, "rgba(246, 211, 222, 0.52)", "rgba(176, 68, 106, 0.26)");
    drawPetal(0, 300, 86, "rgba(217, 205, 240, 0.58)", "rgba(94, 71, 154, 0.34)");

    // Prominent, graceful meditating person in lotus posture
    ctx.save();
    ctx.strokeStyle = "rgba(94, 71, 154, 0.72)";
    ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
    ctx.lineWidth = 7;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // Soft crown halo behind head
    const headHalo = ctx.createRadialGradient(cx, cy - 122, 8, cx, cy - 122, 68);
    headHalo.addColorStop(0, "rgba(251, 220, 203, 0.7)");
    headHalo.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = headHalo;
    ctx.beginPath();
    ctx.arc(cx, cy - 122, 68, 0, Math.PI * 2);
    ctx.fill();

    // Head
    ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
    ctx.beginPath();
    ctx.arc(cx, cy - 122, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Shoulders, serene torso, arms & wide crossed lotus legs
    ctx.beginPath();
    ctx.moveTo(cx, cy - 80);
    ctx.bezierCurveTo(cx - 72, cy - 72, cx - 96, cy + 4, cx - 152, cy + 56);
    ctx.bezierCurveTo(cx - 176, cy + 78, cx - 134, cy + 108, cx - 56, cy + 90);
    ctx.quadraticCurveTo(cx, cy + 72, cx + 56, cy + 90);
    ctx.bezierCurveTo(cx + 134, cy + 108, cx + 176, cy + 78, cx + 152, cy + 56);
    ctx.bezierCurveTo(cx + 96, cy + 4, cx + 72, cy - 72, cx, cy - 80);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Arms & Dhyana mudra hands resting in lap
    ctx.beginPath();
    ctx.moveTo(cx - 64, cy - 34);
    ctx.quadraticCurveTo(cx - 76, cy + 28, cx - 32, cy + 44);
    ctx.quadraticCurveTo(cx, cy + 56, cx + 32, cy + 44);
    ctx.quadraticCurveTo(cx + 76, cy + 28, cx + 64, cy - 34);
    ctx.stroke();
    ctx.restore();

    // 7 aligned chakra energy points along the center spine
    const chakraColors = [
      "rgba(168, 143, 216, 0.85)", // Crown
      "rgba(125, 102, 184, 0.85)", // Third eye
      "rgba(138, 211, 180, 0.85)", // Throat
      "rgba(63, 143, 107, 0.88)",  // Heart
      "rgba(244, 186, 152, 0.9)",  // Solar plexus
      "rgba(238, 168, 194, 0.9)",  // Sacral
      "rgba(196, 118, 148, 0.85)", // Root
    ];
    chakraColors.forEach((col, i) => {
      const yPos = cy - 166 + i * 38;
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(cx, yPos, i === 3 ? 7.5 : 5.5, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function createPetalMoteTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.save();
    ctx.translate(32, 32);
    const grad = ctx.createRadialGradient(0, 0, 2, 0, 0, 26);
    grad.addColorStop(0, "rgba(255, 255, 255, 0.95)");
    grad.addColorStop(0.55, "rgba(255, 255, 255, 0.45)");
    grad.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(0, 0, 12, 24, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export function SanctuaryBackdrop() {
  const canvasHostRef = useRef<HTMLDivElement>(null);

  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(42);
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

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      50,
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.1,
      100
    );
    camera.position.z = 10;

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

    // 1. Larger 3D Levitating Meditation Symbol (Lotus + Prominent Person + Chakras)
    const symbolTexture = createMeditationSymbolTexture();
    const symbolGeo = new THREE.PlaneGeometry(7.2, 7.2);
    const symbolMat = new THREE.MeshBasicMaterial({
      map: symbolTexture,
      transparent: true,
      opacity: 0.62,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const meditationSymbol = new THREE.Mesh(symbolGeo, symbolMat);
    meditationSymbol.position.set(0, 0.1, -1.0);
    scene.add(meditationSymbol);

    // 2. Expanding Reiki aura ripples radiating from the meditating figure
    const rippleCount = 4;
    const ripples = Array.from({ length: rippleCount }, (_, idx) => {
      const geo = new THREE.RingGeometry(0.96, 1.0, 72);
      const mat = new THREE.MeshBasicMaterial({
        color: idx % 2 === 0 ? "#B8A2E6" : "#A2DAC0",
        transparent: true,
        opacity: 0.26,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(0, 0.1, -2.0);
      scene.add(mesh);
      return { mesh, geo, mat, offset: idx / rippleCount };
    });

    // 3. Soft drifting petal motes rising gently
    const moteTexture = createPetalMoteTexture();
    const moteCount = 45;
    const motePos = new Float32Array(moteCount * 3);
    const moteColors = new Float32Array(moteCount * 3);
    const moteSpeed = new Float32Array(moteCount);
    const motePhase = new Float32Array(moteCount);

    const palette = [
      new THREE.Color("#CBB8EE"),
      new THREE.Color("#BCE3CF"),
      new THREE.Color("#F3C2D3"),
      new THREE.Color("#F7D0BA"),
    ];

    const boundX = 11;
    const boundY = 7;

    for (let i = 0; i < moteCount; i++) {
      motePos[i * 3] = (Math.random() - 0.5) * boundX * 2;
      motePos[i * 3 + 1] = (Math.random() - 0.5) * boundY * 2;
      motePos[i * 3 + 2] = (Math.random() - 0.5) * 4;
      moteSpeed[i] = 0.004 + Math.random() * 0.006;
      motePhase[i] = Math.random() * Math.PI * 2;
      const c = palette[i % palette.length];
      moteColors[i * 3] = c.r;
      moteColors[i * 3 + 1] = c.g;
      moteColors[i * 3 + 2] = c.b;
    }

    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute("position", new THREE.BufferAttribute(motePos, 3));
    moteGeo.setAttribute("color", new THREE.BufferAttribute(moteColors, 3));

    const moteMat = new THREE.PointsMaterial({
      size: 0.48,
      map: moteTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.62,
      depthWrite: false,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let scrollTilt = 0;

    const onPointerMove = (e: PointerEvent) => {
      targetX = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 0.7;
      targetY = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 0.5;
    };

    const onScroll = () => {
      scrollTilt = window.scrollY * 0.0005;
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

      meditationSymbol.position.y = 0.1 + Math.sin(t * 0.9) * 0.22;
      const breath = 1 + Math.sin(t * 0.75) * 0.035;
      meditationSymbol.scale.set(breath, breath, 1);
      meditationSymbol.rotation.y = currentX * 0.45 + Math.sin(t * 0.35) * 0.08;
      meditationSymbol.rotation.x = -currentY * 0.35 + scrollTilt * 0.15;

      ripples.forEach((r) => {
        const progress = (t * 0.15 + r.offset) % 1;
        const scale = 2.0 + progress * 4.8;
        r.mesh.scale.set(scale, scale, 1);
        r.mesh.position.y = meditationSymbol.position.y;
        r.mat.opacity = (1 - progress) * 0.25;
        r.mesh.rotation.y = meditationSymbol.rotation.y * 0.5;
        r.mesh.rotation.x = meditationSymbol.rotation.x * 0.5;
      });

      const attr = moteGeo.getAttribute("position") as THREE.BufferAttribute;
      const arr = attr.array as Float32Array;
      for (let i = 0; i < moteCount; i++) {
        const ix = i * 3;
        arr[ix] += Math.sin(t * 0.45 + motePhase[i]) * 0.004 + currentX * 0.002;
        arr[ix + 1] += moteSpeed[i];
        if (arr[ix + 1] > boundY) arr[ix + 1] = -boundY;
        if (arr[ix] > boundX) arr[ix] = -boundX;
        if (arr[ix] < -boundX) arr[ix] = boundX;
      }
      attr.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      symbolTexture.dispose();
      symbolGeo.dispose();
      symbolMat.dispose();
      moteTexture.dispose();
      moteGeo.dispose();
      moteMat.dispose();
      ripples.forEach((r) => {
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
      {/* Subtle sunlit sanctuary background photograph with gentle breathing pan */}
      <motion.div
        animate={{ scale: [1.02, 1.06, 1.02] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 opacity-25"
      >
        <Image
          src="/images/bg-sanctuary-mist.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      {/* Soft pastel light veil */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#FBF8FC]/60 via-[#FBF8FC]/45 to-[#FBF8FC]/75" />

      {/* Sunlit pastel aura blobs */}
      <motion.div
        animate={{
          x: ["-3%", "8%", "-2%", "-3%"],
          y: ["-3%", "6%", "10%", "-3%"],
          scale: [1, 1.08, 0.97, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-28 -left-24 h-[520px] w-[520px] rounded-full bg-[#D9CDF0]/45 blur-[110px]"
      />
      <motion.div
        animate={{
          x: ["3%", "-9%", "5%", "3%"],
          y: ["0%", "10%", "-5%", "0%"],
          scale: [1, 0.95, 1.08, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[14%] -right-24 h-[460px] w-[460px] rounded-full bg-[#F6D3DE]/40 blur-[110px]"
      />
      <motion.div
        animate={{
          x: ["-5%", "9%", "-3%", "-5%"],
          y: ["5%", "-8%", "4%", "5%"],
          scale: [1, 1.08, 0.96, 1],
        }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-28 left-[18%] h-[520px] w-[520px] rounded-full bg-[#CFEADF]/45 blur-[115px]"
      />

      {/* Interactive cursor-following warm glow */}
      <motion.div
        style={{ left: glowLeft, top: glowTop }}
        className="absolute -translate-x-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full bg-radial from-[#D9CDF0]/45 via-[#FBDCCB]/20 to-transparent blur-2xl"
      />

      {/* Three.js 3D floating meditation person, aura ripples, and petal motes */}
      <div ref={canvasHostRef} className="absolute inset-0" />
    </div>
  );
}
