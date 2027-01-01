import { useEffect, useRef, useState } from 'react';

/**
 * Subtle architectural drafting backdrop and live scroll trace for the top navbar.
 */
const NavbarBackdrop = () => {
  const [coords, setCoords] = useState({
    w: typeof window !== 'undefined' ? window.innerWidth : 1440,
    y: 0,
    progress: 0.15,
  });
  const rafRef = useRef(null);

  useEffect(() => {
    const updateMetrics = () => {
      rafRef.current = null;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const scrollY = Math.max(0, window.scrollY || doc.scrollTop || 0);
      const ratio = Math.min(1, Math.max(0, scrollY / maxScroll));

      setCoords({
        w: window.innerWidth,
        y: Math.round(scrollY),
        progress: ratio,
      });
    };

    const onScrollOrResize = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(updateMetrics);
    };

    updateMetrics();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const paddedY = String(coords.y).padStart(3, '0');

  // Compute exact (x, y) along the stepped circuit path in 1440x84 coordinates
  const dotX = 24 + coords.progress * 1392;
  let dotY = 79;
  if (dotX >= 465 && dotX <= 528) {
    const t = (dotX - 465) / (528 - 465);
    dotY = 79 - t * (79 - 62);
  } else if (dotX > 528 && dotX <= 935) {
    dotY = 62;
  } else if (dotX > 935 && dotX <= 998) {
    const t = (dotX - 935) / (998 - 935);
    dotY = 62 + t * (79 - 62);
  }

  return (
    <div className="navbar-backdrop" aria-hidden="true">
      <svg
        className="navbar-backdrop-svg"
        viewBox="0 0 1440 84"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Left-to-center and right flowing contour ribbons */}
        <g fill="none" stroke="#111111">
          <path d="M230,-6 C355,14 430,68 585,78 C740,86 895,52 1035,-6" strokeOpacity="0.13" strokeWidth="1" />
          <path d="M258,-6 C375,18 450,70 605,78 C755,86 905,46 1052,-6" strokeOpacity="0.1" strokeWidth="0.9" />
          <path d="M286,-6 C395,22 470,72 625,78 C770,84 915,40 1070,-6" strokeOpacity="0.08" strokeWidth="0.85" />
          <path d="M1015,86 C1120,66 1215,18 1315,-8" strokeOpacity="0.12" strokeWidth="1" />
          <path d="M1045,86 C1145,62 1235,16 1335,-8" strokeOpacity="0.09" strokeWidth="0.9" />
        </g>

        {/* Small Technical Crosshair (+) */}
        <path d="M300,26 v12 M294,32 h12" stroke="#111111" strokeOpacity="0.45" strokeWidth="1.2" />

        {/* Coordinate Framing Brackets & Diagonal Hatch Marks */}
        <g className="navbar-tech-marks" fill="none" stroke="#111111" strokeOpacity="0.55" strokeWidth="1.2">
          <path d="M758,28 v-10 h10" />
          <path d="M920,48 h10 v-10" />
          <path d="M982,56 l7,-12 M991,56 l7,-12 M1000,56 l7,-12 M1009,56 l7,-12" />
        </g>

        {/* 5x3 Dot Matrix near right menu button */}
        <g className="navbar-dots" fill="#111111" fillOpacity="0.38">
          {[0, 1, 2].map((row) =>
            [0, 1, 2, 3, 4].map((col) => (
              <circle
                key={`nav-dot-${row}-${col}`}
                cx={1242 + col * 13}
                cy={28 + row * 12}
                r="1.3"
              />
            ))
          )}
        </g>
      </svg>

      {/* Stepped Vermilion Circuit Line + Live Scroll Target Node */}
      <svg
        className="navbar-trace-svg"
        viewBox="0 0 1440 84"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="navRedFade" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#d6333f" stopOpacity="0.95" />
            <stop offset="78%" stopColor="#d6333f" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#d6333f" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <path
          d="M0,79 L465,79 C495,79 500,62 528,62 L935,62 C965,62 970,79 998,79 L1440,79"
          fill="none"
          stroke="url(#navRedFade)"
          strokeWidth="1.6"
        />
        <circle cx={dotX} cy={dotY} r="7" fill="#d6333f" fillOpacity="0.18" />
        <circle cx={dotX} cy={dotY} r="3.2" fill="#d6333f" />
      </svg>

      {/* Live Viewport & Scroll Coordinate Readout */}
      <div className="navbar-coords">
        <span>X: {coords.w}</span>
        <span>Y: {paddedY}</span>
      </div>
    </div>
  );
};

export default NavbarBackdrop;
