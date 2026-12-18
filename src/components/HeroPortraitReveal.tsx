"use client";

import React, { useCallback, useEffect, useRef } from "react";

export const FADE_DURATION = 2000;

interface HeroPortraitRevealProps {
  src: string;
  alt: string;
  children?: React.ReactNode;
}

export function HeroPortraitReveal({
  src,
  alt,
  children,
}: HeroPortraitRevealProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const maskCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const sizeRef = useRef({ width: 0, height: 0, dpr: 1 });
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const lastPaintTimeRef = useRef<number>(0);
  const lastFrameTimeRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);
  const drawFrameRef = useRef<(now: number) => void>(() => {});
  const reducedMotionRef = useRef(false);

  const drawFrame = useCallback((now: number) => {
    const canvas = canvasRef.current;
    const maskCanvas = maskCanvasRef.current;
    const img = imgRef.current;
    const { width, height, dpr } = sizeRef.current;

    if (
      !canvas ||
      !maskCanvas ||
      !img ||
      !img.complete ||
      width === 0 ||
      height === 0
    ) {
      rafRef.current = null;
      return;
    }

    const ctx = canvas.getContext("2d");
    const maskCtx = maskCanvas.getContext("2d");
    if (!ctx || !maskCtx) {
      rafRef.current = null;
      return;
    }

    const dt = lastFrameTimeRef.current
      ? Math.min(100, now - lastFrameTimeRef.current)
      : 16.67;
    lastFrameTimeRef.current = now;

    // Gradual fade-out over FADE_DURATION (~2000ms)
    const decayAlpha = Math.min(1, (dt / FADE_DURATION) * 1.45);
    maskCtx.save();
    maskCtx.setTransform(1, 0, 0, 1, 0, 0);
    maskCtx.globalCompositeOperation = "destination-out";
    maskCtx.fillStyle = `rgba(0, 0, 0, ${decayAlpha})`;
    maskCtx.fillRect(0, 0, maskCanvas.width, maskCanvas.height);
    maskCtx.restore();

    // Composite mask + transparent full-color cutout PNG (object-contain object-bottom)
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.globalCompositeOperation = "source-over";
    ctx.drawImage(maskCanvas, 0, 0);

    ctx.globalCompositeOperation = "source-in";
    ctx.scale(dpr, dpr);

    const iw = img.naturalWidth || width;
    const ih = img.naturalHeight || height;
    const scale = Math.min(width / iw, height / ih);
    const drawW = iw * scale;
    const drawH = ih * scale;
    const dx = (width - drawW) / 2;
    const dy = height - drawH; // object-bottom framing

    ctx.drawImage(img, dx, dy, drawW, drawH);
    ctx.restore();

    // Pause loop automatically once all trails have faded out
    if (now - lastPaintTimeRef.current < FADE_DURATION + 450) {
      rafRef.current = requestAnimationFrame((t) => drawFrameRef.current(t));
    } else {
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.restore();
      maskCtx.save();
      maskCtx.setTransform(1, 0, 0, 1, 0, 0);
      maskCtx.clearRect(0, 0, maskCanvas.width, maskCanvas.height);
      maskCtx.restore();
      rafRef.current = null;
      lastFrameTimeRef.current = 0;
    }
  }, []);

  useEffect(() => {
    drawFrameRef.current = drawFrame;
  }, [drawFrame]);

  const ensureLoopRunning = useCallback(() => {
    if (reducedMotionRef.current) return;
    if (rafRef.current === null) {
      lastFrameTimeRef.current = performance.now();
      rafRef.current = requestAnimationFrame((t) => drawFrameRef.current(t));
    }
  }, []);

  const stampBrush = useCallback((x: number, y: number) => {
    const maskCanvas = maskCanvasRef.current;
    const { width, dpr } = sizeRef.current;
    if (!maskCanvas || width === 0) return;

    const maskCtx = maskCanvas.getContext("2d");
    if (!maskCtx) return;

    const radius = Math.max(48, width * 0.23);

    maskCtx.save();
    maskCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    maskCtx.globalCompositeOperation = "source-over";

    const grad = maskCtx.createRadialGradient(x, y, 0, x, y, radius);
    grad.addColorStop(0, "rgba(255, 255, 255, 1)");
    grad.addColorStop(0.42, "rgba(255, 255, 255, 0.72)");
    grad.addColorStop(0.75, "rgba(255, 255, 255, 0.22)");
    grad.addColorStop(1, "rgba(255, 255, 255, 0)");

    maskCtx.fillStyle = grad;
    maskCtx.beginPath();
    maskCtx.arc(x, y, radius, 0, Math.PI * 2);
    maskCtx.fill();
    maskCtx.restore();
  }, []);

  const paintTo = useCallback(
    (x: number, y: number) => {
      const img = imgRef.current;
      if (reducedMotionRef.current || !img || !img.complete || img.naturalWidth === 0) return;

      const prev = lastPointRef.current;
      const { width } = sizeRef.current;
      const radius = Math.max(48, width * 0.23);
      const stepDist = Math.max(5, radius * 0.14);

      if (prev) {
        const dx = x - prev.x;
        const dy = y - prev.y;
        const dist = Math.hypot(dx, dy);
        const steps = Math.max(1, Math.ceil(dist / stepDist));
        for (let i = 1; i <= steps; i++) {
          const t = i / steps;
          stampBrush(prev.x + dx * t, prev.y + dy * t);
        }
      } else {
        stampBrush(x, y);
      }

      lastPointRef.current = { x, y };
      lastPaintTimeRef.current = performance.now();
      ensureLoopRunning();
    },
    [ensureLoopRunning, stampBrush]
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mq.matches;
    const onChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
    };
    mq.addEventListener("change", onChange);

    if (!maskCanvasRef.current) {
      maskCanvasRef.current = document.createElement("canvas");
    }

    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    const maskCanvas = maskCanvasRef.current;
    if (!wrapper || !canvas || !maskCanvas) {
      return () => mq.removeEventListener("change", onChange);
    }

    const updateSize = () => {
      const rect = wrapper.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(rect.width));
      const h = Math.max(1, Math.round(rect.height));

      sizeRef.current = { width: w, height: h, dpr };
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      maskCanvas.width = Math.round(w * dpr);
      maskCanvas.height = Math.round(h * dpr);
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(wrapper);

    return () => {
      mq.removeEventListener("change", onChange);
      ro.disconnect();
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    paintTo(e.clientX - rect.left, e.clientY - rect.top);
  };

  const handlePointerLeave = () => {
    lastPointRef.current = null;
  };

  return (
    <div
      ref={wrapperRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerLeave}
      className="relative w-full max-w-[460px] h-[clamp(360px,74vh,680px)] select-none flex items-end justify-center"
      style={{ touchAction: "pan-y" }}
    >
      {/* Base Grayscale Cutout Portrait (zero background) */}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className="w-full h-full object-contain object-bottom pointer-events-none block"
        style={{ filter: "grayscale(100%) contrast(1.04)" }}
        draggable={false}
      />

      {/* Color Brush-Trail Reveal Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      {/* Floating Overlay Slot (e.g., "My ability card" pill button) */}
      <div className="absolute inset-0 z-20 pointer-events-none [&>*]:pointer-events-auto">
        {children}
      </div>
    </div>
  );
}
