import { useEffect, useRef } from "react";

const PARTICLE_COUNT = 56;
const REPULSION_RADIUS = 160;
const LINK_DISTANCE = 115;

const AmbientParticles = ({ className = "" }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isFinePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    let width = 0;
    let height = 0;
    let rafId = null;
    let isVisible = true;
    const pointer = { x: -9999, y: -9999, active: false };

    const particles = Array.from({ length: PARTICLE_COUNT }, () => {
      const depth = 0.4 + Math.random() * 0.9;
      return {
        x: Math.random(),
        y: Math.random(),
        vx: (Math.random() - 0.5) * 0.35 * depth,
        vy: (-0.12 - Math.random() * 0.25) * depth, // subtle antigravity upward float
        baseVy: (-0.12 - Math.random() * 0.22) * depth,
        radius: 1.1 + depth * 1.5,
        alpha: 0.16 + depth * 0.32,
        depth,
        warm: Math.random() > 0.28,
      };
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      particles.forEach((p) => {
        if (p.x <= 1 && p.y <= 1) {
          p.x = Math.random() * width;
          p.y = Math.random() * height;
        }
      });
    };

    resize();

    const handlePointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && x <= width && y >= 0 && y <= height) {
        pointer.x = x;
        pointer.y = y;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const render = () => {
      if (!isVisible) {
        rafId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      // Soft interactive cursor aura (Antigravity-style field)
      if (isFinePointer && pointer.active) {
        const aura = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          REPULSION_RADIUS
        );
        aura.addColorStop(0, "rgba(207, 175, 130, 0.12)");
        aura.addColorStop(0.55, "rgba(207, 175, 130, 0.04)");
        aura.addColorStop(1, "rgba(207, 175, 130, 0)");
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, REPULSION_RADIUS, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        if (isFinePointer && pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq > 0 && distSq < REPULSION_RADIUS * REPULSION_RADIUS) {
            const dist = Math.sqrt(distSq);
            const ratio = (REPULSION_RADIUS - dist) / REPULSION_RADIUS;
            const nx = dx / dist;
            const ny = dy / dist;
            // Radial antigravity push + subtle tangential swirl
            p.vx += (nx * 0.55 - ny * 0.14) * ratio * p.depth;
            p.vy += (ny * 0.55 + nx * 0.14) * ratio * p.depth;
          }
        }

        // Smooth damping back toward calm antigravity upward drift
        p.vx *= 0.965;
        p.vy = p.vy * 0.965 + p.baseVy * 0.035;

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;
        if (p.y < -12) p.y = height + 12;
        if (p.y > height + 12) p.y = -12;

        // Draw subtle constellation lines when near pointer
        if (isFinePointer && pointer.active) {
          const pdx = p.x - pointer.x;
          const pdy = p.y - pointer.y;
          if (pdx * pdx + pdy * pdy < (REPULSION_RADIUS + 40) ** 2) {
            for (let j = i + 1; j < particles.length; j += 1) {
              const q = particles[j];
              const lx = p.x - q.x;
              const ly = p.y - q.y;
              const lDistSq = lx * lx + ly * ly;
              if (lDistSq < LINK_DISTANCE * LINK_DISTANCE) {
                const lAlpha =
                  (1 - Math.sqrt(lDistSq) / LINK_DISTANCE) * 0.24;
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(q.x, q.y);
                ctx.strokeStyle = `rgba(207, 175, 130, ${lAlpha})`;
                ctx.lineWidth = 0.8;
                ctx.stroke();
              }
            }
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.warm
          ? `rgba(207, 175, 130, ${p.alpha})`
          : `rgba(244, 236, 221, ${p.alpha * 0.85})`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !rafId) {
          rafId = requestAnimationFrame(render);
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(canvas);
    window.addEventListener("resize", resize, { passive: true });
    if (isFinePointer) {
      window.addEventListener("pointermove", handlePointerMove, {
        passive: true,
      });
      document.addEventListener("pointerleave", handlePointerLeave, {
        passive: true,
      });
    }

    rafId = requestAnimationFrame(render);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      if (isFinePointer) {
        window.removeEventListener("pointermove", handlePointerMove);
        document.removeEventListener("pointerleave", handlePointerLeave);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
    />
  );
};

export default AmbientParticles;
