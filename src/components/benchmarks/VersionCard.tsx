import { PassRateRing } from '../shared/PassRateRing';
import type { BenchmarkVersion } from '../../types';

interface VersionCardProps {
  data: BenchmarkVersion;
  label: 'CURRENT' | 'BASELINE' | 'NO SKILL';
  color: string;
  isCurrent?: boolean;
}

export function VersionCard({ data, label, color, isCurrent = false }: VersionCardProps) {
  return (
    <div
      style={{
        flex: '1 1 200px',
        background: 'var(--prism-surface)',
        borderRadius: 12,
        border: `1px solid ${isCurrent ? color + '44' : 'var(--prism-border)'}`,
        padding: 20,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {isCurrent && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 3,
            background: 'var(--prism-gradient)',
          }}
        />
      )}
      <div
        style={{
          fontSize: 10,
          color: 'var(--prism-text-muted)',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          marginBottom: 6,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontSize: 20,
          fontWeight: 700,
          color,
          fontFamily: "'JetBrains Mono', monospace",
          marginBottom: 2,
        }}
      >
        {data.version}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 12 }}>
        <PassRateRing rate={data.passRate} size={56} strokeWidth={4} color={color} />
        <div
          style={{
            fontSize: 11,
            color: 'var(--prism-text-muted)',
            fontFamily: "'JetBrains Mono', monospace",
            lineHeight: 1.7,
          }}
        >
          {(data.meanTokens / 1000).toFixed(0)}K ± {(data.stdTokens / 1000).toFixed(0)}K tok
          <br />
          {data.meanTime.toFixed(1)} ± {data.stdTime.toFixed(1)}s
        </div>
      </div>
    </div>
  );
}
