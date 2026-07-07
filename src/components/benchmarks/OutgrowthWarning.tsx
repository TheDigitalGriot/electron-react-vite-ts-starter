import { Badge } from '../shared/Badge';
import { useNavigationDispatch } from '../../context/NavigationContext';

interface OutgrowthWarningProps {
  withoutSkillRate: number;
  withSkillRate: number;
  perSkillGaps: { skill: string; gap: number }[];
}

export function OutgrowthWarning({ withoutSkillRate, withSkillRate, perSkillGaps }: OutgrowthWarningProps) {
  const dispatch = useNavigationDispatch();
  const improvement = Math.round((withSkillRate - withoutSkillRate) * 100);

  return (
    <div
      style={{
        background: 'var(--prism-amber-dim)',
        borderRadius: 12,
        padding: '16px 20px',
        border: '1px solid var(--prism-amber-border, rgba(251, 176, 64, 0.13))',
        display: 'flex',
        gap: 14,
        alignItems: 'flex-start',
      }}
    >
      <span style={{ fontSize: 20, flexShrink: 0 }}>⚠</span>
      <div>
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--prism-amber)', marginBottom: 4 }}>
          Model Outgrowth Watch
        </div>
        <div style={{ fontSize: 12, color: 'var(--prism-text-dim)', lineHeight: 1.5 }}>
          Without-skill baseline achieves {Math.round(withoutSkillRate * 100)}% pass rate.
          Skills are still providing significant value (+{improvement}% improvement).
          Run outgrowth checks quarterly to detect when base Claude catches up to capability-uplift skills.
        </div>
        <div style={{ marginTop: 10, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {perSkillGaps.map((item) => (
            <span
              key={item.skill}
              onClick={() =>
                dispatch({
                  type: 'NAVIGATE',
                  screen: 'skill-graph',
                  params: { skillFilter: item.skill },
                })
              }
              style={{ cursor: 'pointer' }}
            >
              <Badge label={`${item.skill}: ${item.gap}% gap`} color="var(--prism-amber)" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
