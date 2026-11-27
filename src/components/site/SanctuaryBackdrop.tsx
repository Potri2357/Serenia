"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import * as THREE from "three";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

function createSoftMoteTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 28);
    grad.addColorStop(0, "rgba(255, 255, 255, 0.95)");
    grad.addColorStop(0.5, "rgba(255, 255, 255, 0.45)");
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
      52,
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 1.2, 10);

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

    // 1. 3D Undulating Reiki Energy Field (sculpted harmonic wave mesh)
    const fieldGeo = new THREE.PlaneGeometry(28, 18, 48, 32);
    const fieldBase = Float32Array.from(
      (fieldGeo.getAttribute("position") as THREE.BufferAttribute).array as Float32Array
    );
    const fieldMat = new THREE.MeshBasicMaterial({
      color: "#C4B1EA",
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const energyField = new THREE.Mesh(fieldGeo, fieldMat);
    energyField.rotation.x = -Math.PI * 0.36;
    energyField.position.set(0, -2.8, -3.5);
    scene.add(energyField);

    // Secondary soft mint wave mesh layered slightly deeper
    const field2Geo = new THREE.PlaneGeometry(28, 18, 36, 24);
    const field2Base = Float32Array.from(
      (field2Geo.getAttribute("position") as THREE.BufferAttribute).array as Float32Array
    );
    const field2Mat = new THREE.MeshBasicMaterial({
      color: "#A8DEC3",
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    const energyField2 = new THREE.Mesh(field2Geo, field2Mat);
    energyField2.rotation.x = -Math.PI * 0.34;
    energyField2.position.set(0, -3.2, -5.0);
    scene.add(energyField2);

    // 2. 3D Floating Translucent Healing Crystals (Octahedron & Icosahedron polyhedra)
    const crystalColors = ["#C7B4ED", "#B4E2CA", "#F4C2D4", "#F7CEB7", "#A992DF"];
    const crystals = Array.from({ length: 12 }, (_, idx) => {
      const radius = 0.38 + (idx % 3) * 0.18;
      const geo =
        idx % 2 === 0
          ? new THREE.OctahedronGeometry(radius, 0)
          : new THREE.IcosahedronGeometry(radius * 0.85, 0);
      const mat = new THREE.MeshBasicMaterial({
        color: crystalColors[idx % crystalColors.length],
        transparent: true,
        opacity: 0.28,
      });
      const wireGeo = new THREE.EdgesGeometry(geo);
      const wireMat = new THREE.LineBasicMaterial({
        color: "#7C64BA",
        transparent: true,
        opacity: 0.25,
      });

      const group = new THREE.Group();
      group.add(new THREE.Mesh(geo, mat));
      group.add(new THREE.LineSegments(wireGeo, wireMat));

      const x = ((idx % 4) - 1.5) * 4.4 + (Math.random() - 0.5) * 1.4;
      const y = (Math.floor(idx / 4) - 1) * 3.4 + (Math.random() - 0.5) * 1.0;
      const z = -1.5 - (idx % 3) * 1.4;
      group.position.set(x, y, z);

      scene.add(group);
      return {
        group,
        geo,
        mat,
        wireGeo,
        wireMat,
        baseX: x,
        baseY: y,
        phase: idx * 0.9,
        rotSpeedX: 0.12 + (idx % 3) * 0.06,
        rotSpeedY: 0.15 + (idx % 4) * 0.05,
      };
    });

    // 3. Soft sunlit dust motes rising gently
    const moteTexture = createSoftMoteTexture();
    const moteCount = 50;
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

    const boundX = 12;
    const boundY = 7.5;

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
      size: 0.42,
      map: moteTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let scrollOffset = 0;

    const onPointerMove = (e: PointerEvent) => {
      targetX = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 1.2;
      targetY = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 0.9;
    };

    const onScroll = () => {
      scrollOffset = window.scrollY * 0.0014;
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

      // Subtle camera parallax with pointer & scroll
      camera.position.x = currentX * 0.8;
      camera.position.y = 1.2 - currentY * 0.5 - scrollOffset * 0.4;
      camera.lookAt(0, 0, -2);

      // Animate 3D energy wave terrain
      const f1Attr = fieldGeo.getAttribute("position") as THREE.BufferAttribute;
      const f1Arr = f1Attr.array as Float32Array;
      for (let i = 0; i < f1Arr.length; i += 3) {
        const bx = fieldBase[i];
        const by = fieldBase[i + 1];
        f1Arr[i + 2] =
          Math.sin(bx * 0.35 + t * 0.6 + scrollOffset) * 0.65 +
          Math.cos(by * 0.4 + t * 0.5) * 0.55;
      }
      f1Attr.needsUpdate = true;

      const f2Attr = field2Geo.getAttribute("position") as THREE.BufferAttribute;
      const f2Arr = f2Attr.array as Float32Array;
      for (let i = 0; i < f2Arr.length; i += 3) {
        const bx = field2Base[i];
        const by = field2Base[i + 1];
        f2Arr[i + 2] =
          Math.cos(bx * 0.3 + t * 0.45) * 0.7 +
          Math.sin(by * 0.35 - t * 0.4 + scrollOffset) * 0.5;
      }
      f2Attr.needsUpdate = true;

      // Gently float & tumble 3D healing crystals in place (no center orbiting)
      crystals.forEach((c) => {
        c.group.position.y = c.baseY + Math.sin(t * 0.65 + c.phase) * 0.35;
        c.group.position.x = c.baseX + Math.cos(t * 0.4 + c.phase) * 0.22;
        c.group.rotation.x = t * c.rotSpeedX + currentY * 0.3;
        c.group.rotation.y = t * c.rotSpeedY + currentX * 0.3;
      });

      // Gentle upward drifting motes
      const attr = moteGeo.getAttribute("position") as THREE.BufferAttribute;
      const arr = attr.array as Float32Array;
      for (let i = 0; i < moteCount; i++) {
        const ix = i * 3;
        arr[ix] += Math.sin(t * 0.45 + motePhase[i]) * 0.004;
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
      fieldGeo.dispose();
      fieldMat.dispose();
      field2Geo.dispose();
      field2Mat.dispose();
      moteTexture.dispose();
      moteGeo.dispose();
      moteMat.dispose();
      crystals.forEach((c) => {
        c.geo.dispose();
        c.mat.dispose();
        c.wireGeo.dispose();
        c.wireMat.dispose();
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
      {/* Subtle sunlit sanctuary background photograph */}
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

      <div className="absolute inset-0 bg-gradient-to-b from-[#FBF8FC]/60 via-[#FBF8FC]/45 to-[#FBF8FC]/75" />

      {/* Drifting sunlit pastel aura blobs */}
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

      {/* Three.js 3D harmonic wave terrain & floating translucent healing crystals */}
      <div ref={canvasHostRef} className="absolute inset-0" />
    </div>
  );
}
