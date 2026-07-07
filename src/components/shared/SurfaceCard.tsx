import type { ReactNode, CSSProperties } from 'react';

interface SurfaceCardProps {
  title?: string;
  headerRight?: ReactNode;
  children: ReactNode;
  accentColor?: string;
  style?: CSSProperties;
}

export function SurfaceCard({ title, headerRight, children, accentColor, style }: SurfaceCardProps) {
  return (
    <div
      style={{
        background: 'var(--prism-surface)',
        borderRadius: 10,
        border: '1px solid var(--prism-border)',
        overflow: 'hidden',
        ...style,
      }}
    >
      {accentColor && (
        <div style={{ height: 3, background: accentColor }} />
      )}
      {title && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '12px 16px',
            borderBottom: '1px solid var(--prism-border)',
            fontSize: 13,
            fontWeight: 600,
          }}
        >
          <span>{title}</span>
          {headerRight}
        </div>
      )}
      <div style={{ padding: 16 }}>
        {children}
      </div>
    </div>
  );
}
