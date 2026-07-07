import { Badge } from '../shared/Badge';
import type { Skill } from '../../types';

interface GraphLegendProps {
  skills: Skill[];
}

export function GraphLegend({ skills }: GraphLegendProps) {
  const capCount = skills.filter((s) => s.type === 'capability').length;
  const prefCount = skills.filter((s) => s.type === 'preference').length;

  return (
    <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
      <Badge label={`● Capability Uplift (${capCount})`} color="var(--prism-blue)" />
      <Badge label={`● Encoded Preference (${prefCount})`} color="var(--prism-amber)" />
      <Badge label="● Meta Router" color="var(--prism-teal)" />
    </div>
  );
}
