import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

interface ThreadsBackgroundProps {
  className?: string;
}

interface ThreadSpec {
  yRatio: number;
  amplitude: number;
  frequency: number;
  speed: number;
  phase: number;
  lineWidth: number;
  color: string;
}

const THREADS: readonly ThreadSpec[] = [
  {
    yRatio: 0.28,
    amplitude: 22,
    frequency: 0.0032,
    speed: 0.00055,
    phase: 0.2,
    lineWidth: 1.5,
    color: "rgba(192, 24, 46, 0.14)",
  },
  {
    yRatio: 0.38,
    amplitude: 30,
    frequency: 0.0026,
    speed: 0.00042,
    phase: 1.4,
    lineWidth: 1.25,
    color: "rgba(192, 24, 46, 0.1)",
  },
  {
    yRatio: 0.52,
    amplitude: 26,
    frequency: 0.0038,
    speed: -0.00048,
    phase: 2.6,
    lineWidth: 1.75,
    color: "rgba(158, 16, 35, 0.12)",
  },
  {
    yRatio: 0.65,
    amplitude: 34,
    frequency: 0.0022,
    speed: 0.00038,
    phase: 3.9,
    lineWidth: 1.15,
    color: "rgba(58, 3, 20, 0.08)",
  },
  {
    yRatio: 0.78,
    amplitude: 20,
    frequency: 0.0041,
    speed: -0.0006,
    phase: 5.1,
    lineWidth: 1.25,
    color: "rgba(192, 24, 46, 0.09)",
  },
];

/**
 * Lightweight 2D canvas flowing threads background inspired by React Bits Threads.
 * Renders subtle crimson & rose ribbon waves with gentle pointer reactivity.
 */
export function ThreadsBackground({ className }: Readonly<ThreadsBackgroundProps>) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const parent = canvas.parentElement;
    let width = parent?.clientWidth ?? window.innerWidth;
    let height = parent?.clientHeight ?? 480;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pointer = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5, active: false };
    let rafId = 0;

    const resize = () => {
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
    };

    resize();

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => resize())
        : null;
    if (resizeObserver && parent) {
      resizeObserver.observe(parent);
    }

    const handlePointerMove = (e: PointerEvent) => {
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointer.targetX = (e.clientX - rect.left) / rect.width;
      pointer.targetY = (e.clientY - rect.top) / rect.height;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
      pointer.targetX = 0.5;
      pointer.targetY = 0.5;
    };

    if (parent && !shouldReduceMotion) {
      parent.addEventListener("pointermove", handlePointerMove, { passive: true });
      parent.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    }

    const drawFrame = (time: number) => {
      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const step = Math.max(8, Math.floor(width / 90));
      const pointerInfluenceX = (pointer.x - 0.5) * 40;
      const pointerInfluenceY = (pointer.y - 0.5) * 28;

      for (const thread of THREADS) {
        ctx.beginPath();
        ctx.lineWidth = thread.lineWidth;
        ctx.strokeStyle = thread.color;
        ctx.lineCap = "round";

        const baseY = height * thread.yRatio;

        for (let x = 0; x <= width + step; x += step) {
          const normX = x / Math.max(1, width);
          const edgeFade = Math.sin(normX * Math.PI);
          const distToPointer = Math.abs(normX - pointer.x);
          const localPull = Math.max(0, 1 - distToPointer * 2.4) * pointerInfluenceY;

          const wavePrimary = Math.sin(
            x * thread.frequency + time * thread.speed + thread.phase,
          );
          const waveSecondary = Math.cos(
            x * thread.frequency * 0.55 - time * thread.speed * 0.7 + thread.phase,
          );

          const y =
            baseY +
            (wavePrimary * thread.amplitude +
              waveSecondary * (thread.amplitude * 0.45) +
              localPull +
              pointerInfluenceX * 0.15) *
              (0.35 + 0.65 * edgeFade);

          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        ctx.stroke();
      }
    };

    if (shouldReduceMotion) {
      drawFrame(0);
    } else {
      const tick = (now: number) => {
        if (!document.hidden) {
          drawFrame(now);
        }
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      if (parent && !shouldReduceMotion) {
        parent.removeEventListener("pointermove", handlePointerMove);
        parent.removeEventListener("pointerleave", handlePointerLeave);
      }
    };
  }, [shouldReduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className ?? "pointer-events-none absolute inset-0 h-full w-full"}
    />
  );
}
