interface MetricRowProps {
  label: string;
  currentVal: number;
  baselineVal: number;
  unit: string;
  lowerIsBetter: boolean;
}

function MetricRow({ label, currentVal, baselineVal, unit, lowerIsBetter }: MetricRowProps) {
  const max = Math.max(currentVal, baselineVal) * 1.15;
  const delta = currentVal - baselineVal;
  const improved = lowerIsBetter ? delta < 0 : delta > 0;

  const formatDelta = () => {
    const prefix = delta > 0 ? '+' : '';
    const arrow = lowerIsBetter ? (delta < 0 ? '↓' : '↑') : (delta > 0 ? '↑' : '↓');
    const value = unit === '%' ? Math.abs(delta).toFixed(0) : Math.abs(delta).toFixed(1);
    return `${prefix}${arrow} ${value}${unit}`;
  };

  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
        <span style={{ fontSize: 12, color: 'var(--prism-text-dim)' }}>{label}</span>
        <span
          style={{
            fontSize: 11,
            fontWeight: 600,
            fontFamily: "'JetBrains Mono', monospace",
            color: improved ? 'var(--prism-green)' : 'var(--prism-red)',
          }}
        >
          {formatDelta()}
        </span>
      </div>
      <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
        <div style={{ flex: 1 }}>
          <div
            style={{
              height: 6,
              borderRadius: 3,
              background: 'var(--prism-green-dim)',
              width: `${(currentVal / max) * 100}%`,
              marginBottom: 3,
              transition: 'width 0.6s ease',
            }}
          >
            <div style={{ height: '100%', borderRadius: 3, background: 'var(--prism-green)', width: '100%' }} />
          </div>
          <div
            style={{
              height: 6,
              borderRadius: 3,
              background: 'var(--prism-amber-dim)',
              width: `${(baselineVal / max) * 100}%`,
              transition: 'width 0.6s ease',
            }}
          >
            <div style={{ height: '100%', borderRadius: 3, background: 'var(--prism-amber)', width: '100%' }} />
          </div>
        </div>
        <div
          style={{
            width: 70,
            textAlign: 'right',
            fontSize: 11,
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          <div style={{ color: 'var(--prism-green)' }}>
            {currentVal.toFixed(unit === '%' ? 0 : 0)}{unit}
          </div>
          <div style={{ color: 'var(--prism-amber)' }}>
            {baselineVal.toFixed(unit === '%' ? 0 : 0)}{unit}
          </div>
        </div>
      </div>
    </div>
  );
}

interface MetricComparisonProps {
  currentVersion: string;
  baselineVersion: string;
  currentPassRate: number;
  baselinePassRate: number;
  currentTokens: number;
  baselineTokens: number;
  currentTime: number;
  baselineTime: number;
}

export function MetricComparison({
  currentVersion,
  baselineVersion,
  currentPassRate,
  baselinePassRate,
  currentTokens,
  baselineTokens,
  currentTime,
  baselineTime,
}: MetricComparisonProps) {
  return (
    <div
      style={{
        background: 'var(--prism-surface)',
        borderRadius: 12,
        border: '1px solid var(--prism-border)',
        padding: 24,
        marginBottom: 20,
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 20,
        }}
      >
        <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--prism-text)' }}>Metric Comparison</div>
        <div style={{ display: 'flex', gap: 12, fontSize: 11 }}>
          <span style={{ color: 'var(--prism-green)', display: 'flex', alignItems: 'center', gap: 4 }}>
            <span
              style={{
                width: 10,
                height: 3,
                background: 'var(--prism-green)',
                borderRadius: 2,
                display: 'inline-block',
              }}
            />
            {currentVersion}
          </span>
          <span style={{ color: 'var(--prism-amber)', display: 'flex', alignItems: 'center', gap: 4 }}>
            <span
              style={{
                width: 10,
                height: 3,
                background: 'var(--prism-amber)',
                borderRadius: 2,
                display: 'inline-block',
              }}
            />
            {baselineVersion}
          </span>
        </div>
      </div>
      <MetricRow label="Pass Rate" currentVal={currentPassRate * 100} baselineVal={baselinePassRate * 100} unit="%" lowerIsBetter={false} />
      <MetricRow label="Mean Tokens" currentVal={currentTokens} baselineVal={baselineTokens} unit="" lowerIsBetter={true} />
      <MetricRow label="Mean Time (s)" currentVal={currentTime} baselineVal={baselineTime} unit="s" lowerIsBetter={true} />
    </div>
  );
}
