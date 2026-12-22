"use client";

import { useEffect, useRef } from "react";

type Point = { x: number; y: number; born: number };

export function CursorEffects({
  enabled,
  sound,
}: {
  enabled: boolean;
  sound: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const soundRef = useRef(sound);
  useEffect(() => {
    soundRef.current = sound;
  }, [sound]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const fine = matchMedia("(pointer: fine)");
    const cell = 8;
    let width = 0,
      height = 0,
      frame = 0,
      previousFrame = 0;
    let trail: Point[] = [],
      waves: Point[] = [];
    let lastPoint: Point | null = null;
    let audio: AudioContext | undefined;
    let disposed = false;
    let lastClick = -Infinity;

    const resize = () => {
      width = innerWidth;
      height = innerHeight;
      // One backing pixel per CSS pixel; crisp grid, bounded GPU memory.
      canvas.width = width;
      canvas.height = height;
    };
    const clear = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      trail = [];
      waves = [];
      lastPoint = null;
      context.clearRect(0, 0, width, height);
    };
    const render = (now: number) => {
      frame = 0;
      if (document.hidden || reduced.matches || !enabled) {
        clear();
        return;
      }
      if (now - previousFrame < 1000 / 45) {
        frame = requestAnimationFrame(render);
        return;
      }
      previousFrame = now;
      context.clearRect(0, 0, width, height);
      trail = trail.filter((point) => now - point.born < 520);
      waves = waves.filter((point) => now - point.born < 1100);
      // Merge overlapping stamps into one intensity per grid cell.
      const pixels = new Map<number, number>();
      const columns = Math.ceil(width / cell);
      for (const point of trail) {
        const life = 1 - (now - point.born) / 520;
        const radius = 14 + life * 27;
        for (
          let y = Math.max(0, Math.floor((point.y - radius) / cell));
          y <= Math.min(Math.ceil(height / cell), (point.y + radius) / cell);
          y++
        ) {
          for (
            let x = Math.max(0, Math.floor((point.x - radius) / cell));
            x < Math.min(columns, (point.x + radius) / cell);
            x++
          ) {
            const distance =
              Math.hypot(x * cell + 4 - point.x, y * cell + 4 - point.y) /
              radius;
            if (distance >= 1) continue;
            const intensity = (1 - distance) * life;
            const key = y * columns + x;
            pixels.set(key, Math.max(pixels.get(key) ?? 0, intensity));
          }
        }
      }
      for (const [key, intensity] of pixels) {
        context.globalAlpha = Math.min(0.94, intensity * 2.2);
        context.fillStyle =
          intensity > 0.65
            ? "#ffe33f"
            : intensity > 0.43
              ? "#d9b72d"
              : intensity > 0.22
                ? "#506de6"
                : "#2b3d78";
        context.fillRect(
          (key % columns) * cell,
          Math.floor(key / columns) * cell,
          cell - 1,
          cell - 1,
        );
      }
      for (const wave of waves) {
        const progress = (now - wave.born) / 1100;
        const radius =
          18 + progress * Math.min(900, Math.max(width, height) * 0.85);
        const thickness = 38 + progress * 100;
        const fade = Math.pow(1 - progress, 1.25);
        const reach = radius + thickness;
        for (
          let y = Math.max(0, Math.floor((wave.y - reach) / cell) * cell);
          y < Math.min(height, wave.y + reach);
          y += cell
        ) {
          for (
            let x = Math.max(0, Math.floor((wave.x - reach) / cell) * cell);
            x < Math.min(width, wave.x + reach);
            x += cell
          ) {
            const distance = Math.hypot(x + 4 - wave.x, y + 4 - wave.y);
            const band = Math.abs(distance - radius) / thickness;
            if (band >= 1) continue;
            context.globalAlpha = (1 - band) * fade * 0.85;
            context.fillStyle =
              band > 0.65 ? "#4664d8" : band > 0.2 ? "#ed643e" : "#f3d644";
            context.fillRect(x, y, cell - 1, cell - 1);
          }
        }
      }
      context.globalAlpha = 1;
      if (trail.length || waves.length) frame = requestAnimationFrame(render);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };
    const move = (event: PointerEvent) => {
      if (
        !enabled ||
        reduced.matches ||
        !fine.matches ||
        event.pointerType === "touch"
      )
        return;
      const point = {
        x: event.clientX,
        y: event.clientY,
        born: performance.now(),
      };
      // Interpolate fast movements so the trail stays connected.
      if (lastPoint && point.born - lastPoint.born < 100) {
        const steps = Math.min(
          18,
          Math.ceil(
            Math.hypot(point.x - lastPoint.x, point.y - lastPoint.y) / 12,
          ),
        );
        for (let i = 1; i < steps; i++)
          trail.push({
            x: lastPoint.x + ((point.x - lastPoint.x) * i) / steps,
            y: lastPoint.y + ((point.y - lastPoint.y) * i) / steps,
            born: point.born,
          });
      }
      trail.push(point);
      if (trail.length > 100) trail.splice(0, trail.length - 100);
      lastPoint = point;
      schedule();
    };
    const playClick = () => {
      if (!soundRef.current) return;
      try {
        audio ??= new AudioContext();
        const play = () => {
          if (!audio || disposed || !soundRef.current) return;
          const oscillator = audio.createOscillator();
          const gain = audio.createGain();
          const now = audio.currentTime;
          oscillator.type = "sine";
          oscillator.frequency.setValueAtTime(900, now);
          oscillator.frequency.exponentialRampToValueAtTime(260, now + 0.035);
          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.exponentialRampToValueAtTime(0.055, now + 0.002);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);
          oscillator.connect(gain);
          gain.connect(audio.destination);
          oscillator.start(now);
          oscillator.stop(now + 0.06);
          oscillator.onended = () => {
            oscillator.disconnect();
            gain.disconnect();
          };
        };
        if (audio.state === "suspended")
          void audio
            .resume()
            .then(play)
            .catch(() => {});
        else play();
      } catch {
        /* Sound is optional when Web Audio is unavailable. */
      }
    };
    const click = (event: MouseEvent) => {
      const target = event.target;
      if (
        target instanceof Element &&
        target.closest(
          "[data-sound-toggle], input, textarea, select, [contenteditable='true']",
        )
      )
        return;
      const now = performance.now();
      if (now - lastClick < 90) return;
      lastClick = now;
      playClick();
      if (!enabled || reduced.matches || event.detail === 0) return;
      waves.push({ x: event.clientX, y: event.clientY, born: now });
      if (waves.length > 3) waves.shift();
      schedule();
    };
    const visibility = () => {
      if (document.hidden) clear();
    };
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("click", click, { capture: true });
    window.addEventListener("blur", clear);
    document.addEventListener("pointerleave", clear);
    document.addEventListener("visibilitychange", visibility);
    reduced.addEventListener("change", clear);
    fine.addEventListener("change", clear);
    return () => {
      disposed = true;
      clear();
      void audio?.close().catch(() => {});
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("click", click, { capture: true });
      window.removeEventListener("blur", clear);
      document.removeEventListener("pointerleave", clear);
      document.removeEventListener("visibilitychange", visibility);
      reduced.removeEventListener("change", clear);
      fine.removeEventListener("change", clear);
    };
  }, [enabled]);

  return (
    <canvas ref={canvasRef} className="cursor-effects" aria-hidden="true" />
  );
}
