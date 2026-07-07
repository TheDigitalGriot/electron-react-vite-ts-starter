import type { ReactNode } from 'react';

interface StatCardProps {
  icon?: ReactNode;
  label: string;
  value: string;
  subtitle?: ReactNode;
  color?: string;
}

export function StatCard({ icon, label, value, subtitle, color = 'var(--prism-text)' }: StatCardProps) {
  return (
    <div
      style={{
        background: 'var(--prism-surface)',
        borderRadius: 10,
        padding: '16px 20px',
        border: '1px solid var(--prism-border)',
        flex: 1,
        minWidth: 140,
      }}
    >
      <div
        style={{
          fontSize: 11,
          color: 'var(--prism-text-muted)',
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          marginBottom: 8,
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        {icon && <span style={{ marginRight: 6 }}>{icon}</span>}
        {label}
      </div>
      <div
        style={{
          fontSize: 28,
          fontWeight: 700,
          color,
          fontFamily: "'JetBrains Mono', monospace",
          lineHeight: 1,
        }}
      >
        {value}
      </div>
      {subtitle && (
        <div style={{ fontSize: 12, color: 'var(--prism-text-dim)', marginTop: 6 }}>
          {subtitle}
        </div>
      )}
    </div>
  );
}
