interface ComparatorVerdictProps {
  winner: string;
  reasoning?: string;
}

export function ComparatorVerdict({ winner, reasoning }: ComparatorVerdictProps) {
  const isWithSkill = winner === 'with_skill';

  return (
    <div
      style={{
        background: isWithSkill ? 'var(--prism-green-dim)' : 'var(--prism-red-dim)',
        border: `1px solid ${isWithSkill ? 'var(--prism-green)' : 'var(--prism-red)'}`,
        borderRadius: 8,
        padding: '12px 16px',
        display: 'flex',
        alignItems: 'flex-start',
        gap: 10,
      }}
    >
      <span style={{ fontSize: 18 }}>{'\u2696'}</span>
      <div>
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--prism-text)', marginBottom: 4 }}>
          Comparator Verdict: {isWithSkill ? 'with_skill wins' : 'old_skill wins'}
        </div>
        <div style={{ fontSize: 12, color: 'var(--prism-text-dim)', lineHeight: 1.5 }}>
          {reasoning || 'Blind A/B comparison selected the with_skill output as superior across content quality, structural organization, and rubric alignment.'}
        </div>
      </div>
    </div>
  );
}
