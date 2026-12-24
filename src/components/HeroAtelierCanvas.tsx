"use client";

import React, { useEffect, useRef } from "react";

type MotifType = "slash" | "diamond" | "stitch";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  angle: number;
  spin: number;
  motif: MotifType;
  color: string;
}

const PALETTE = [
  { rgb: "0, 149, 255", weight: 0.55 },   // NOVERTH Electric Blue
  { rgb: "201, 179, 130", weight: 0.35 }, // Champagne Gold
  { rgb: "245, 245, 245", weight: 0.1 },  // Crisp Silver-White
];

function pickColor(): string {
  const r = Math.random();
  let acc = 0;
  for (const item of PALETTE) {
    acc += item.weight;
    if (r <= acc) return item.rgb;
  }
  return PALETTE[0].rgb;
}

function pickMotif(): MotifType {
  const r = Math.random();
  if (r < 0.38) return "slash";
  if (r < 0.72) return "diamond";
  return "stitch";
}

export function HeroAtelierCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId = 0;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];

    const initParticles = () => {
      const count = Math.min(54, Math.max(24, Math.floor(width / 28)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.38,
        vy: -0.22 - Math.random() * 0.48,
        size: 2.6 + Math.random() * 3.4,
        alpha: 0.25 + Math.random() * 0.55,
        angle: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.008,
        motif: pickMotif(),
        color: pickColor(),
      }));
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    resize();
    const observer = new ResizeObserver(resize);
    if (canvas.parentElement) {
      observer.observe(canvas.parentElement);
    }

    const linkDistance = 115;

    const drawMotif = (p: Particle) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.strokeStyle = `rgba(${p.color}, ${p.alpha})`;
      ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;

      if (p.motif === "slash") {
        // NOVERTH signature angled razor slash
        ctx.rotate(-0.62);
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(-p.size * 1.15, 0);
        ctx.lineTo(p.size * 1.15, 0);
        ctx.stroke();
      } else if (p.motif === "diamond") {
        // Precision woven diamond stud
        ctx.rotate(Math.PI / 4 + p.angle * 0.2);
        const s = p.size * 0.72;
        ctx.beginPath();
        ctx.moveTo(0, -s);
        ctx.lineTo(s, 0);
        ctx.lineTo(0, s);
        ctx.lineTo(-s, 0);
        ctx.closePath();
        ctx.fill();
      } else {
        // Fine atelier cross-stitch (+)
        ctx.rotate(p.angle * 0.35);
        ctx.lineWidth = 1.1;
        const arm = p.size * 0.85;
        ctx.beginPath();
        ctx.moveTo(-arm, 0);
        ctx.lineTo(arm, 0);
        ctx.moveTo(0, -arm);
        ctx.lineTo(0, arm);
        ctx.stroke();
      }

      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Update positions & draw motifs
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.angle += p.spin;

        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;
        if (p.y < -12) {
          p.y = height + 12;
          p.x = Math.random() * width;
        }

        drawMotif(p);
      }

      // Faint woven thread connections between nearby motifs
      ctx.lineWidth = 0.7;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDistance) {
            const lineAlpha = (1 - dist / linkDistance) * 0.11;
            ctx.strokeStyle = `rgba(0, 149, 255, ${lineAlpha})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      animationId = window.requestAnimationFrame(render);
    };

    animationId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationId);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[2]"
    />
  );
}
