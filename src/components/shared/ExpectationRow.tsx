interface ExpectationRowProps {
  text: string;
  passed: boolean;
  evidence: string;
}

export function ExpectationRow({ text, passed, evidence }: ExpectationRowProps) {
  return (
    <div
      style={{
        display: 'flex',
        gap: 10,
        padding: '8px 0',
        borderBottom: '1px solid var(--prism-border)',
        fontSize: 13,
      }}
    >
      <span
        style={{
          color: passed ? 'var(--prism-green)' : 'var(--prism-red)',
          fontSize: 14,
          flexShrink: 0,
          width: 20,
          textAlign: 'center',
        }}
      >
        {passed ? '\u2713' : '\u2717'}
      </span>
      <div style={{ flex: 1 }}>
        <div style={{ color: 'var(--prism-text)' }}>{text}</div>
        <div
          style={{
            fontSize: 11,
            color: 'var(--prism-text-muted)',
            marginTop: 3,
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          {evidence}
        </div>
      </div>
    </div>
  );
}
