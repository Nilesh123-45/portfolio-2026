import { useEffect, useRef } from 'react';

const GRID_STEP = 56;
const BEND_RADIUS = 190;
const BEND_STRENGTH = 0.22;
const SEGMENT_STEP = 18;

/**
 * Architectural 56px grid canvas that gently bends toward the cursor on desktop
 * and sits idle with zero animation frames when the pointer rests or leaves.
 */
const InteractiveGrid = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const parent = canvas.parentElement;
    if (!parent) return undefined;

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const interactive = finePointer && !reducedMotion;

    let width = 0;
    let height = 0;
    let rafId = null;

    const pointer = {
      targetX: -9999,
      targetY: -9999,
      x: -9999,
      y: -9999,
      targetStrength: 0,
      strength: 0,
    };

    const drawGrid = () => {
      ctx.clearRect(0, 0, width, height);

      const hasActiveWarp = interactive && pointer.strength > 0.005;

      // Subtle warm vermilion tint right beneath the cursor (kept intentionally soft)
      if (hasActiveWarp) {
        const grad = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          150
        );
        grad.addColorStop(0, `rgba(214, 51, 63, ${(0.055 * pointer.strength).toFixed(4)})`);
        grad.addColorStop(1, 'rgba(214, 51, 63, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 150, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.strokeStyle = 'rgba(17, 17, 17, 0.048)';
      ctx.lineWidth = 1;

      const displace = (gx, gy) => {
        const dx = pointer.x - gx;
        const dy = pointer.y - gy;
        const distSq = dx * dx + dy * dy;
        if (distSq >= BEND_RADIUS * BEND_RADIUS) {
          return [gx, gy];
        }
        const dist = Math.sqrt(distSq);
        const falloff = (1 - dist / BEND_RADIUS) ** 2;
        const pull = BEND_STRENGTH * falloff * pointer.strength;
        return [gx + dx * pull, gy + dy * pull];
      };

      // Vertical grid lines
      for (let x = 0; x <= width; x += GRID_STEP) {
        ctx.beginPath();
        if (!hasActiveWarp || Math.abs(x - pointer.x) > BEND_RADIUS) {
          ctx.moveTo(x + 0.5, 0);
          ctx.lineTo(x + 0.5, height);
        } else {
          const yStart = Math.max(0, Math.floor((pointer.y - BEND_RADIUS) / SEGMENT_STEP) * SEGMENT_STEP);
          const yEnd = Math.min(height, Math.ceil((pointer.y + BEND_RADIUS) / SEGMENT_STEP) * SEGMENT_STEP);
          ctx.moveTo(x + 0.5, 0);
          if (yStart > 0) ctx.lineTo(x + 0.5, yStart);
          for (let y = yStart; y <= yEnd; y += SEGMENT_STEP) {
            const [wx, wy] = displace(x, y);
            ctx.lineTo(wx + 0.5, wy);
          }
          if (yEnd < height) ctx.lineTo(x + 0.5, height);
        }
        ctx.stroke();
      }

      // Horizontal grid lines
      for (let y = 0; y <= height; y += GRID_STEP) {
        ctx.beginPath();
        if (!hasActiveWarp || Math.abs(y - pointer.y) > BEND_RADIUS) {
          ctx.moveTo(0, y + 0.5);
          ctx.lineTo(width, y + 0.5);
        } else {
          const xStart = Math.max(0, Math.floor((pointer.x - BEND_RADIUS) / SEGMENT_STEP) * SEGMENT_STEP);
          const xEnd = Math.min(width, Math.ceil((pointer.x + BEND_RADIUS) / SEGMENT_STEP) * SEGMENT_STEP);
          ctx.moveTo(0, y + 0.5);
          if (xStart > 0) ctx.lineTo(xStart, y + 0.5);
          for (let x = xStart; x <= xEnd; x += SEGMENT_STEP) {
            const [wx, wy] = displace(x, y);
            ctx.lineTo(wx, wy + 0.5);
          }
          if (xEnd < width) ctx.lineTo(width, y + 0.5);
        }
        ctx.stroke();
      }
    };

    const tick = () => {
      rafId = null;

      pointer.x += (pointer.targetX - pointer.x) * 0.16;
      pointer.y += (pointer.targetY - pointer.y) * 0.16;
      pointer.strength += (pointer.targetStrength - pointer.strength) * 0.14;

      if (pointer.targetStrength === 0 && pointer.strength < 0.004) {
        pointer.strength = 0;
      }

      drawGrid();

      const dx = Math.abs(pointer.targetX - pointer.x);
      const dy = Math.abs(pointer.targetY - pointer.y);
      const ds = Math.abs(pointer.targetStrength - pointer.strength);

      if (dx > 0.25 || dy > 0.25 || ds > 0.004) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const scheduleFrame = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(tick);
    };

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawGrid();
    };

    const onPointerMove = (e) => {
      if (!interactive) return;
      const rect = canvas.getBoundingClientRect();
      const localX = e.clientX - rect.left;
      const localY = e.clientY - rect.top;

      if (pointer.strength === 0) {
        pointer.x = localX;
        pointer.y = localY;
      }
      pointer.targetX = localX;
      pointer.targetY = localY;
      pointer.targetStrength = 1;
      scheduleFrame();
    };

    const onPointerLeave = () => {
      pointer.targetStrength = 0;
      if (pointer.strength > 0) {
        scheduleFrame();
      }
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(parent);

    if (interactive) {
      window.addEventListener('mousemove', onPointerMove, { passive: true });
      document.addEventListener('mouseleave', onPointerLeave);
      window.addEventListener('blur', onPointerLeave);
    }

    return () => {
      resizeObserver.disconnect();
      if (interactive) {
        window.removeEventListener('mousemove', onPointerMove);
        document.removeEventListener('mouseleave', onPointerLeave);
        window.removeEventListener('blur', onPointerLeave);
      }
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return <canvas ref={canvasRef} className="page-grid-canvas" aria-hidden="true" />;
};

export default InteractiveGrid;
