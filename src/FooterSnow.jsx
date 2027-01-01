import { useEffect, useRef } from 'react';

/**
 * Renders gentle falling snow particles across the dark footer canvas.
 */
const FooterSnow = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const parent = canvas.parentElement;
    if (!parent) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let animationId = null;
    let flakes = [];

    const createFlake = (spawnAtTop = false) => ({
      x: Math.random() * width,
      y: spawnAtTop ? -Math.random() * 20 : Math.random() * height,
      radius: 0.8 + Math.random() * 2.1,
      speedY: 0.25 + Math.random() * 0.75,
      speedX: (Math.random() - 0.5) * 0.35,
      swayAmp: 0.15 + Math.random() * 0.35,
      swayPhase: Math.random() * Math.PI * 2,
      alpha: 0.22 + Math.random() * 0.62,
    });

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = Math.max(36, Math.min(95, Math.floor((width * height) / 4200)));
      if (flakes.length === 0) {
        flakes = Array.from({ length: targetCount }, () => createFlake(false));
      } else if (flakes.length < targetCount) {
        while (flakes.length < targetCount) flakes.push(createFlake(false));
      } else if (flakes.length > targetCount) {
        flakes = flakes.slice(0, targetCount);
      }
    };

    const drawFrame = (time) => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i += 1) {
        const f = flakes[i];
        if (!reducedMotion) {
          f.y += f.speedY;
          f.x += f.speedX + Math.sin(time * 0.001 + f.swayPhase) * f.swayAmp;

          if (f.y > height + 6) {
            flakes[i] = createFlake(true);
            continue;
          }
          if (f.x > width + 6) f.x = -6;
          if (f.x < -6) f.x = width + 6;
        }

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(246, 245, 240, ${f.alpha})`;
        ctx.fill();
      }

      if (!reducedMotion) {
        animationId = window.requestAnimationFrame(drawFrame);
      }
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(parent);

    if (reducedMotion) {
      drawFrame(0);
    } else {
      animationId = window.requestAnimationFrame(drawFrame);
    }

    return () => {
      resizeObserver.disconnect();
      if (animationId !== null) {
        window.cancelAnimationFrame(animationId);
      }
    };
  }, []);

  return <canvas ref={canvasRef} className="footer-snow-canvas" aria-hidden="true" />;
};

export default FooterSnow;
