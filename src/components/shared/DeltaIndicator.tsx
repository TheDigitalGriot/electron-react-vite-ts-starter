interface DeltaIndicatorProps {
  delta: number;
  lowerIsBetter?: boolean;
}

export function DeltaIndicator({ delta, lowerIsBetter = false }: DeltaIndicatorProps) {
  if (delta === 0) {
    return <span style={{ color: 'var(--prism-text-muted)', fontSize: 12 }}>&mdash;</span>;
  }

  const isPositive = delta > 0;
  const isGood = lowerIsBetter ? !isPositive : isPositive;

  return (
    <span
      style={{
        color: isGood ? 'var(--prism-green)' : 'var(--prism-red)',
        fontSize: 12,
        fontWeight: 600,
        fontFamily: "'JetBrains Mono', monospace",
      }}
    >
      {isPositive ? '\u25B2' : '\u25BC'} {Math.abs(delta * 100).toFixed(0)}%
    </span>
  );
}
