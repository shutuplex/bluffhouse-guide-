import React, { useMemo } from 'react';

const FLAKE_COUNT = 36;

export default function SnowOverlay({ enabled = true }) {
  const flakes = useMemo(() => {
    return Array.from({ length: FLAKE_COUNT }, (_, i) => {
      // Deterministic pseudo-random distribution for smooth, non-jittery renders
      const left = ((i * 29 + 7) % 100);
      const size = 2 + (i % 4) * 1.1; // 2px to 5.3px
      const duration = 9 + (i % 7) * 2.1; // 9s to 21.6s
      const delay = -((i * 1.7) % duration);
      const drift = ((i % 2 === 0 ? 1 : -1) * (14 + (i % 5) * 8));
      const opacity = 0.28 + (i % 5) * 0.11;
      const blur = i % 3 === 0 ? '0.6px' : '0px';

      return {
        id: i,
        style: {
          left: `${left}%`,
          width: `${size}px`,
          height: `${size}px`,
          filter: blur !== '0px' ? `blur(${blur})` : undefined,
          '--flake-duration': `${duration}s`,
          '--flake-delay': `${delay}s`,
          '--flake-drift': `${drift}px`,
          '--flake-opacity': opacity,
        },
      };
    });
  }, []);

  if (!enabled) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-30 overflow-hidden"
      aria-hidden="true"
    >
      {flakes.map((flake) => (
        <span
          key={flake.id}
          className="snowflake-particle"
          style={flake.style}
        />
      ))}
    </div>
  );
}
