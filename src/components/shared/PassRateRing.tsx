import { useEffect, useState } from 'react';

interface PassRateRingProps {
  rate: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
}

export function PassRateRing({ rate, size = 48, strokeWidth = 4, color }: PassRateRingProps) {
  const [animated, setAnimated] = useState(false);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - rate);
  const ringColor = color || (rate >= 0.8 ? 'var(--prism-green)' : rate >= 0.6 ? 'var(--prism-amber)' : 'var(--prism-red)');

  useEffect(() => {
    const id = requestAnimationFrame(() => setAnimated(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--prism-border)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={ringColor}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={animated ? offset : circumference}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 800ms ease' }}
        />
      </svg>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: size <= 36 ? 10 : 12,
          fontWeight: 600,
          fontFamily: "'JetBrains Mono', monospace",
          color: 'var(--prism-text)',
        }}
      >
        {Math.round(rate * 100)}%
      </div>
    </div>
  );
}
