import type { CSSProperties } from 'react';

interface SpectralBarProps {
  maxWidth?: number;
  style?: CSSProperties;
}

export function SpectralBar({ maxWidth = 240, style }: SpectralBarProps) {
  return (
    <div
      style={{
        height: 2,
        background: 'var(--prism-gradient)',
        borderRadius: 1,
        maxWidth,
        ...style,
      }}
    />
  );
}
