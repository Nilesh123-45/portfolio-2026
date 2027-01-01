import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import InteractiveGrid from './InteractiveGrid.jsx';

gsap.registerPlugin(ScrollTrigger);

const COMPASS_TICKS = Array.from({ length: 72 }, (_, idx) => {
  const angle = (idx * 5 * Math.PI) / 180;
  const isMajor = idx % 6 === 0;
  const rInner = isMajor ? 393 : 398;
  const rOuter = 405;
  return {
    id: idx,
    x1: 720 + Math.cos(angle) * rInner,
    y1: 475 + Math.sin(angle) * rInner,
    x2: 720 + Math.cos(angle) * rOuter,
    y2: 475 + Math.sin(angle) * rOuter,
    isMajor,
  };
});

/**
 * Scroll-driven architectural grid and drafting SVG parallax backdrop.
 */
const PageBackdrop = () => {
  const rootRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.6,
          },
        });

        // 1. Background grid drifts slowly behind content
        tl.to('.page-grid-layer', { y: -168, ease: 'none', duration: 1 }, 0);

        // 2. Top-right and bottom-left curved ribbons shift in opposite directions
        tl.to('.backdrop-ribbon-top', { x: 56, y: -76, rotation: 3, transformOrigin: '85% 15%', ease: 'none', duration: 1 }, 0);
        tl.to('.backdrop-ribbon-bottom', { x: -56, y: 76, rotation: -3, transformOrigin: '15% 85%', ease: 'none', duration: 1 }, 0);

        // 3. Circular compass outlines slowly rotate and gently expand
        tl.to('.backdrop-circle-group', { rotation: 48, scale: 1.12, svgOrigin: '720 475', ease: 'none', duration: 1 }, 0);

        // 4. Crosshair symbols (+) gently rotate in place
        tl.to('.backdrop-cross-cw', { rotation: 135, transformOrigin: '50% 50%', ease: 'none', duration: 1 }, 0);
        tl.to('.backdrop-cross-ccw', { rotation: -135, transformOrigin: '50% 50%', ease: 'none', duration: 1 }, 0);

        // 5. Dot matrices subtly fade in and out across scroll (counter-phase)
        tl.to('.backdrop-dots-tl', {
          keyframes: [
            { opacity: 0.16, y: -10, duration: 0.33, ease: 'sine.inOut' },
            { opacity: 0.75, y: -20, duration: 0.34, ease: 'sine.inOut' },
            { opacity: 0.24, y: -30, duration: 0.33, ease: 'sine.inOut' },
          ],
        }, 0);

        tl.to('.backdrop-dots-br', {
          keyframes: [
            { opacity: 0.75, y: 10, duration: 0.33, ease: 'sine.inOut' },
            { opacity: 0.18, y: 20, duration: 0.34, ease: 'sine.inOut' },
            { opacity: 0.65, y: 30, duration: 0.33, ease: 'sine.inOut' },
          ],
        }, 0);

        // 6. Subtle parallax drift on brackets and hatch marks
        tl.to('.backdrop-bracket-tl', { y: -28, ease: 'none', duration: 1 }, 0);
        tl.to('.backdrop-bracket-br', { y: 28, ease: 'none', duration: 1 }, 0);
        tl.to('.backdrop-hatches', { x: 24, y: -18, ease: 'none', duration: 1 }, 0);
      }, rootRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={rootRef} className="backdrop-root" aria-hidden="true">
      <div className="page-grid-layer">
        <InteractiveGrid />
      </div>
      <div className="page-backdrop">
        <svg
          className="backdrop-svg"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="ribbonShadeTop" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#111111" stopOpacity="0.02" />
              <stop offset="65%" stopColor="#111111" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#111111" stopOpacity="0.14" />
            </linearGradient>
            <linearGradient id="ribbonShadeBottom" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#111111" stopOpacity="0.12" />
              <stop offset="55%" stopColor="#111111" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#111111" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {/* Architectural Compass Circle Outlines + Radial Ticks + Red Arcs */}
          <g className="backdrop-circle-group">
            <circle
              cx="720"
              cy="475"
              r="405"
              fill="none"
              stroke="#111111"
              strokeOpacity="0.12"
              strokeWidth="1.2"
            />
            <circle
              cx="720"
              cy="475"
              r="365"
              fill="none"
              stroke="#111111"
              strokeOpacity="0.08"
              strokeWidth="0.9"
            />
            <circle
              cx="720"
              cy="475"
              r="445"
              fill="none"
              stroke="#111111"
              strokeOpacity="0.07"
              strokeWidth="1"
              strokeDasharray="4 14"
            />
            {/* Radial Compass Ticks */}
            <g stroke="#111111" strokeOpacity="0.18">
              {COMPASS_TICKS.map((t) => (
                <line
                  key={t.id}
                  x1={t.x1}
                  y1={t.y1}
                  x2={t.x2}
                  y2={t.y2}
                  strokeWidth={t.isMajor ? '1.3' : '0.8'}
                />
              ))}
            </g>
            {/* Opposite Vermilion Dial Arcs */}
            <path
              d="M396,232 A405,405 0 0,1 460,168"
              fill="none"
              stroke="#d6333f"
              strokeOpacity="0.85"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M1044,718 A405,405 0 0,1 980,782"
              fill="none"
              stroke="#d6333f"
              strokeOpacity="0.85"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* Top 12-o'clock Red Chevron Indicator */}
            <path
              d="M720,96 L727,114 L720,109 L713,114 Z"
              fill="#d6333f"
              fillOpacity="0.85"
            />
          </g>

          {/* Top-Right Flowing Contour Ribbon */}
          <g className="backdrop-ribbon-top">
            <path
              d="M960,-10 C1070,55 1175,38 1245,145 C1305,235 1370,275 1455,250 L1455,145 C1375,185 1320,145 1265,65 C1205,-20 1105,-5 1020,-10 Z"
              fill="url(#ribbonShadeTop)"
            />
            <path d="M960,-10 C1075,52 1175,40 1245,148 C1308,244 1372,282 1455,252" fill="none" stroke="#111111" strokeOpacity="0.55" strokeWidth="1.25" />
            <path d="M982,-10 C1090,46 1188,36 1256,142 C1316,236 1378,272 1455,242" fill="none" stroke="#111111" strokeOpacity="0.22" strokeWidth="0.9" />
            <path d="M1004,-10 C1106,40 1200,32 1268,136 C1325,226 1384,260 1455,230" fill="none" stroke="#111111" strokeOpacity="0.18" strokeWidth="0.9" />
            <path d="M1026,-10 C1122,34 1212,28 1280,128 C1334,214 1390,246 1455,216" fill="none" stroke="#111111" strokeOpacity="0.15" strokeWidth="0.9" />
            <path d="M1048,-10 C1138,28 1224,24 1292,118 C1344,198 1396,230 1455,198" fill="none" stroke="#111111" strokeOpacity="0.14" strokeWidth="0.9" />
            <path d="M1070,-10 C1154,22 1236,18 1304,106 C1354,180 1404,210 1455,176" fill="none" stroke="#111111" strokeOpacity="0.14" strokeWidth="0.9" />
            <path d="M1092,-10 C1170,16 1248,12 1316,92 C1366,158 1412,186 1455,150" fill="none" stroke="#111111" strokeOpacity="0.22" strokeWidth="1" />
          </g>

          {/* Bottom-Left Flowing Contour Ribbon */}
          <g className="backdrop-ribbon-bottom">
            <path
              d="M-15,595 C75,605 145,675 215,745 C295,825 375,855 460,910 L265,910 C195,845 115,825 55,755 C15,708 -5,695 -15,690 Z"
              fill="url(#ribbonShadeBottom)"
            />
            <path d="M-15,595 C78,605 148,676 218,746 C298,826 378,856 460,910" fill="none" stroke="#111111" strokeOpacity="0.55" strokeWidth="1.25" />
            <path d="M-15,612 C72,622 140,690 208,758 C286,836 364,864 440,910" fill="none" stroke="#111111" strokeOpacity="0.22" strokeWidth="0.9" />
            <path d="M-15,628 C66,640 132,704 198,770 C272,844 348,872 418,910" fill="none" stroke="#111111" strokeOpacity="0.18" strokeWidth="0.9" />
            <path d="M-15,644 C60,658 124,718 186,782 C256,852 330,878 394,910" fill="none" stroke="#111111" strokeOpacity="0.15" strokeWidth="0.9" />
            <path d="M-15,660 C54,676 114,734 172,794 C238,858 308,884 366,910" fill="none" stroke="#111111" strokeOpacity="0.14" strokeWidth="0.9" />
            <path d="M-15,676 C48,694 102,750 156,808 C216,866 282,888 334,910" fill="none" stroke="#111111" strokeOpacity="0.16" strokeWidth="0.9" />
            <path d="M-15,692 C42,714 88,768 136,824 C190,876 250,894 295,910" fill="none" stroke="#111111" strokeOpacity="0.22" strokeWidth="1" />
          </g>

          {/* Top-Left 5x3 Dot Matrix */}
          <g className="backdrop-dots-tl" fill="#111111" fillOpacity="0.55">
            {[0, 1, 2].map((row) =>
              [0, 1, 2, 3, 4].map((col) => (
                <circle
                  key={`tl-${row}-${col}`}
                  cx={84 + col * 15}
                  cy={152 + row * 15}
                  r="1.5"
                />
              ))
            )}
          </g>

          {/* Bottom-Right 5x3 Dot Matrix */}
          <g className="backdrop-dots-br" fill="#111111" fillOpacity="0.55">
            {[0, 1, 2].map((row) =>
              [0, 1, 2, 3, 4].map((col) => (
                <circle
                  key={`br-${row}-${col}`}
                  cx={1296 + col * 15}
                  cy={764 + row * 15}
                  r="1.5"
                />
              ))
            )}
          </g>

          {/* Vermilion Technical Crosshairs (+) — each wrapped for centered rotation */}
          <g className="backdrop-cross-cw" stroke="#d6333f" strokeOpacity="0.62" strokeWidth="1.5">
            <path d="M84,114 v16 M76,122 h16" />
          </g>
          <g className="backdrop-cross-ccw" stroke="#d6333f" strokeOpacity="0.62" strokeWidth="1.5">
            <path d="M210,564 v16 M202,572 h16" />
          </g>
          <g className="backdrop-cross-ccw" stroke="#d6333f" strokeOpacity="0.62" strokeWidth="1.5">
            <path d="M1126,388 v16 M1118,396 h16" />
          </g>
          <g className="backdrop-cross-cw" stroke="#d6333f" strokeOpacity="0.62" strokeWidth="1.5">
            <path d="M1182,638 v16 M1174,646 h16" />
          </g>

          {/* Corner Drafting Brackets */}
          <g className="backdrop-bracket-tl" fill="none" stroke="#111111" strokeOpacity="0.6" strokeWidth="1.5">
            <path d="M100,404 v-14 h14" />
          </g>
          <g className="backdrop-bracket-br" fill="none" stroke="#111111" strokeOpacity="0.6" strokeWidth="1.5">
            <path d="M1350,518 h14 v-14" />
          </g>

          {/* Diagonal Hatch Marks (/////) */}
          <g className="backdrop-hatches" stroke="#111111" strokeOpacity="0.6" strokeWidth="1.4">
            <path d="M1192,438 l10,-14" />
            <path d="M1204,438 l10,-14" />
            <path d="M1216,438 l10,-14" />
            <path d="M1228,438 l10,-14" />
            <path d="M1240,438 l10,-14" />
          </g>
        </svg>
      </div>
    </div>
  );
};

export default PageBackdrop;
