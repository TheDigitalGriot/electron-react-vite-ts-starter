import { SurfaceCard } from '../shared/SurfaceCard';
import { ExpectationRow } from '../shared/ExpectationRow';
import type { Expectation } from '../../types';

interface ExpectationsPanelProps {
  expectations: Expectation[];
}

export function ExpectationsPanel({ expectations }: ExpectationsPanelProps) {
  const passCount = expectations.filter(e => e.passed).length;

  return (
    <SurfaceCard
      title={`Expectations (${passCount}/${expectations.length} passed)`}
    >
      {expectations.map((exp, i) => (
        <ExpectationRow
          key={i}
          text={exp.text}
          passed={exp.passed}
          evidence={exp.evidence}
        />
      ))}
    </SurfaceCard>
  );
}
