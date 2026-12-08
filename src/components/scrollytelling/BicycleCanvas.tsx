"use client";

import { useEffect, useRef, type MutableRefObject } from "react";

interface BicycleCanvasProps {
  frames: (HTMLImageElement | undefined)[];
  targetProgressRef: MutableRefObject<number>;
}

const SMOOTHING_TIME_MS = 55;

export default function BicycleCanvas({
  frames,
  targetProgressRef,
}: BicycleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || frames.length === 0) return;

    const ctx = canvas.getContext("2d", {
      alpha: false,
      desynchronized: true,
    });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let disposed = false;
    let displayedProgress = targetProgressRef.current;
    let lastDrawnIndex = -1;
    let lastTime = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      lastDrawnIndex = -1;
    };

    const drawFrame = (image: HTMLImageElement) => {
      if (!image.naturalWidth || !image.naturalHeight) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const scale = Math.max(
        width / image.naturalWidth,
        height / image.naturalHeight,
      );

      const drawWidth = image.naturalWidth * scale;
      const drawHeight = image.naturalHeight * scale;
      const x = (width - drawWidth) / 2;
      const y = (height - drawHeight) / 2;

      ctx.drawImage(image, x, y, drawWidth, drawHeight);
    };

    // If the exact requested frame is still downloading, draw the closest
    // available frame instead of freezing on a blank canvas.
    const findAvailableFrame = (wantedIndex: number) => {
      if (frames[wantedIndex]?.naturalWidth) {
        return { image: frames[wantedIndex]!, index: wantedIndex };
      }

      for (let distance = 1; distance < frames.length; distance += 1) {
        const before = wantedIndex - distance;
        const after = wantedIndex + distance;

        if (before >= 0 && frames[before]?.naturalWidth) {
          return { image: frames[before]!, index: before };
        }

        if (after < frames.length && frames[after]?.naturalWidth) {
          return { image: frames[after]!, index: after };
        }
      }

      return null;
    };

    const tick = (time: number) => {
      if (disposed) return;
      rafId = window.requestAnimationFrame(tick);
      if (!width || !height) return;

      const delta = lastTime === 0 ? 16.67 : Math.min(time - lastTime, 50);
      lastTime = time;

      const target = Math.max(0, Math.min(1, targetProgressRef.current));
      const easing = 1 - Math.exp(-delta / SMOOTHING_TIME_MS);

      displayedProgress += (target - displayedProgress) * easing;

      if (Math.abs(target - displayedProgress) < 0.00001) {
        displayedProgress = target;
      }

      const wantedIndex = Math.min(
        frames.length - 1,
        Math.max(0, Math.round(displayedProgress * (frames.length - 1))),
      );

      const available = findAvailableFrame(wantedIndex);
      if (!available || available.index === lastDrawnIndex) return;

      drawFrame(available.image);
      lastDrawnIndex = available.index;
    };

    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    rafId = window.requestAnimationFrame(tick);

    return () => {
      disposed = true;
      resizeObserver.disconnect();
      window.cancelAnimationFrame(rafId);
    };
  }, [frames, targetProgressRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Flying Wheels showroom walkthrough"
      className="block h-full w-full"
    />
  );
}
