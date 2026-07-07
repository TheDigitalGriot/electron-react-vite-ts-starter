import { useTrace } from '../../context/TraceContext';

export function StepDetailPanel() {
  const { selectedStep } = useTrace();

  if (!selectedStep) {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100%',
          color: 'var(--prism-text-muted)',
          fontSize: 13,
          textAlign: 'center',
          padding: 20,
        }}
      >
        Click a node in the DAG to view step details.
      </div>
    );
  }

  const endTime = selectedStep.time + selectedStep.duration;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: 4 }}>
      {/* Agent Card */}
      <div
        style={{
          background: 'var(--prism-navy-light)',
          borderRadius: 8,
          padding: '14px 16px',
          borderLeft: `3px solid ${selectedStep.color}`,
        }}
      >
        <div
          style={{
            fontSize: 14,
            fontWeight: 700,
            fontFamily: "'JetBrains Mono', monospace",
            color: selectedStep.color,
            marginBottom: 4,
          }}
        >
          {selectedStep.agent}
        </div>
        <div style={{ fontSize: 12, color: 'var(--prism-text-dim)' }}>
          {selectedStep.action}
        </div>
      </div>

      {/* Timing */}
      <div>
        <div style={{ fontSize: 11, color: 'var(--prism-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>
          Timing
        </div>
        {[
          ['Start', `${selectedStep.time.toFixed(1)}s`],
          ['Duration', `${selectedStep.duration.toFixed(1)}s`],
          ['End', `${endTime.toFixed(1)}s`],
        ].map(([label, value]) => (
          <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', fontSize: 12 }}>
            <span style={{ color: 'var(--prism-text-dim)' }}>{label}</span>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", color: 'var(--prism-text)' }}>{value}</span>
          </div>
        ))}
      </div>

      {/* Tool Calls */}
      <div>
        <div style={{ fontSize: 11, color: 'var(--prism-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>
          Tool Calls ({selectedStep.tools.length})
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {selectedStep.tools.map((tool, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                padding: '6px 10px',
                background: 'var(--prism-navy-light)',
                borderRadius: 6,
                fontSize: 11,
              }}
            >
              <span style={{ color: 'var(--prism-text-muted)' }}>{'\u2192'}</span>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", color: 'var(--prism-teal)' }}>
                {tool}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
