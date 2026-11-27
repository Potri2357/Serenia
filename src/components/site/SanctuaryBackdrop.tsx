"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

function createPetalTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.save();
    ctx.translate(32, 32);
    // Soft lotus-petal / light-mote silhouette
    const grad = ctx.createRadialGradient(0, 0, 2, 0, 0, 28);
    grad.addColorStop(0, "rgba(255, 255, 255, 0.95)");
    grad.addColorStop(0.55, "rgba(255, 255, 255, 0.55)");
    grad.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(0, 0, 14, 26, 0, 0, Math.PI * 2);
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

    const petalTexture = createPetalTexture();

    // 1. Sacred 8-petal Reiki lotus mandala geometry (delicate rotating center)
    const mandalaGroup = new THREE.Group();
    mandalaGroup.position.set(0, 0.2, -2);

    const petalCurvePoints = 240;
    const lotusGeo = new THREE.BufferGeometry();
    const lotusPositions = new Float32Array((petalCurvePoints + 1) * 3);
    for (let i = 0; i <= petalCurvePoints; i++) {
      const theta = (i / petalCurvePoints) * Math.PI * 2;
      const r = 2.6 + 0.95 * Math.cos(8 * theta);
      lotusPositions[i * 3] = r * Math.cos(theta);
      lotusPositions[i * 3 + 1] = r * Math.sin(theta);
      lotusPositions[i * 3 + 2] = 0;
    }
    lotusGeo.setAttribute("position", new THREE.BufferAttribute(lotusPositions, 3));
    const lotusMat = new THREE.LineBasicMaterial({
      color: "#A88FD8",
      transparent: true,
      opacity: 0.28,
    });
    mandalaGroup.add(new THREE.Line(lotusGeo, lotusMat));

    // Inner sacred lotus layer (rotated 22.5 deg)
    const innerLotusGeo = new THREE.BufferGeometry();
    const innerPositions = new Float32Array((petalCurvePoints + 1) * 3);
    for (let i = 0; i <= petalCurvePoints; i++) {
      const theta = (i / petalCurvePoints) * Math.PI * 2;
      const r = 1.65 + 0.6 * Math.cos(8 * theta + Math.PI / 8);
      innerPositions[i * 3] = r * Math.cos(theta);
      innerPositions[i * 3 + 1] = r * Math.sin(theta);
      innerPositions[i * 3 + 2] = 0.2;
    }
    innerLotusGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(innerPositions, 3)
    );
    const innerLotusMat = new THREE.LineBasicMaterial({
      color: "#E3A7BD",
      transparent: true,
      opacity: 0.26,
    });
    mandalaGroup.add(new THREE.Line(innerLotusGeo, innerLotusMat));
    scene.add(mandalaGroup);

    // 2. Expanding breathing Reiki aura ripples (concentric rings)
    const rippleCount = 4;
    const ripples = Array.from({ length: rippleCount }, (_, idx) => {
      const geo = new THREE.RingGeometry(0.95, 1.0, 72);
      const mat = new THREE.MeshBasicMaterial({
        color: idx % 2 === 0 ? "#C9B6EE" : "#B5E0CA",
        transparent: true,
        opacity: 0.25,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(0, 0.2, -2.5);
      scene.add(mesh);
      return { mesh, geo, mat, offset: idx / rippleCount };
    });

    // 3. Soft drifting morning-light motes / petal wisps
    const moteCount = 55;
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
      moteSpeed[i] = 0.004 + Math.random() * 0.007;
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
      size: 0.52,
      map: petalTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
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
      targetX = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 0.8;
      targetY = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 0.6;
    };

    const onScroll = () => {
      scrollTilt = window.scrollY * 0.0008;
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

      // Meditative lotus mandala rotation + gentle breath scale
      const breathScale = 1 + Math.sin(t * 0.75) * 0.05;
      mandalaGroup.scale.set(breathScale, breathScale, 1);
      mandalaGroup.rotation.z = t * 0.045 + scrollTilt;
      mandalaGroup.rotation.x = currentY * 0.35;
      mandalaGroup.rotation.y = currentX * 0.35;

      // Expanding calm water/aura ripples
      ripples.forEach((r) => {
        const progress = (t * 0.14 + r.offset) % 1;
        const scale = 1.2 + progress * 4.8;
        r.mesh.scale.set(scale, scale, 1);
        r.mat.opacity = (1 - progress) * 0.24;
        r.mesh.rotation.x = currentY * 0.2;
        r.mesh.rotation.y = currentX * 0.2;
      });

      // Gentle upward drifting sunlight motes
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
      petalTexture.dispose();
      lotusGeo.dispose();
      lotusMat.dispose();
      innerLotusGeo.dispose();
      innerLotusMat.dispose();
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
      {/* Sunlit pastel aura blobs */}
      <motion.div
        animate={{
          x: ["-3%", "8%", "-2%", "-3%"],
          y: ["-3%", "6%", "10%", "-3%"],
          scale: [1, 1.08, 0.97, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-28 -left-24 h-[520px] w-[520px] rounded-full bg-[#D9CDF0]/55 blur-[110px]"
      />
      <motion.div
        animate={{
          x: ["3%", "-9%", "5%", "3%"],
          y: ["0%", "10%", "-5%", "0%"],
          scale: [1, 0.95, 1.08, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[14%] -right-24 h-[460px] w-[460px] rounded-full bg-[#F6D3DE]/50 blur-[110px]"
      />
      <motion.div
        animate={{
          x: ["-5%", "9%", "-3%", "-5%"],
          y: ["5%", "-8%", "4%", "5%"],
          scale: [1, 1.08, 0.96, 1],
        }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-28 left-[18%] h-[520px] w-[520px] rounded-full bg-[#CFEADF]/55 blur-[115px]"
      />

      {/* Interactive cursor-following warm glow */}
      <motion.div
        style={{ left: glowLeft, top: glowTop }}
        className="absolute -translate-x-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full bg-radial from-[#D9CDF0]/45 via-[#FBDCCB]/20 to-transparent blur-2xl"
      />

      {/* Three.js Reiki lotus mandala, breathing ripples, and sunlit motes */}
      <div ref={canvasHostRef} className="absolute inset-0" />
    </div>
  );
}
