import { useRef } from 'react';

/**
 * Interactive card wrapper providing animated red corner brackets and
 * a cursor-tracking concentric ripple glow inside the card on hover.
 */
const HoverCard = ({ className = '', children }) => {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={cardRef}
      className={`interactive-card ${className}`.trim()}
      onMouseMove={handleMouseMove}
    >
      <div className="card-cursor-fx" aria-hidden="true">
        <span className="card-cursor-glow" />
        <span className="card-ripple-ring card-ripple-ring--1" />
        <span className="card-ripple-ring card-ripple-ring--2" />
        <span className="card-ripple-ring card-ripple-ring--3" />
      </div>
      <span className="card-bracket card-bracket--tl" aria-hidden="true" />
      <span className="card-bracket card-bracket--tr" aria-hidden="true" />
      <span className="card-bracket card-bracket--bl" aria-hidden="true" />
      <span className="card-bracket card-bracket--br" aria-hidden="true" />
      {children}
    </div>
  );
};

export default HoverCard;
