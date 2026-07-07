import { DeltaIndicator } from '../shared/DeltaIndicator';
import { useNavigationDispatch } from '../../context/NavigationContext';
import type { Skill } from '../../types';

interface SkillBreakdownProps {
  skills: Skill[];
}

export function SkillBreakdown({ skills }: SkillBreakdownProps) {
  const dispatch = useNavigationDispatch();

  return (
    <div
      style={{
        marginTop: 20,
        background: 'var(--prism-surface)',
        borderRadius: 12,
        border: '1px solid var(--prism-border)',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          padding: '14px 20px',
          borderBottom: '1px solid var(--prism-border)',
          fontSize: 14,
          fontWeight: 600,
          color: 'var(--prism-text)',
        }}
      >
        Per-Skill Breakdown
      </div>
      {skills.map((skill, i) => {
        const barColor =
          skill.passRate >= 0.8
            ? 'var(--prism-green)'
            : skill.passRate >= 0.6
              ? 'var(--prism-amber)'
              : 'var(--prism-red)';

        return (
          <div
            key={skill.name}
            onClick={() =>
              dispatch({
                type: 'NAVIGATE',
                screen: 'eval-explorer',
                params: { skillFilter: skill.name },
              })
            }
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '10px 20px',
              gap: 14,
              borderBottom: i < skills.length - 1 ? '1px solid var(--prism-border-light, rgba(42, 63, 95, 0.13))' : 'none',
              cursor: 'pointer',
              transition: 'background 0.15s ease',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = 'var(--prism-surface-hover)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = '';
            }}
          >
            <div
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: 'var(--prism-text)',
                fontFamily: "'JetBrains Mono', monospace",
                flex: '0 0 160px',
              }}
            >
              {skill.name}
            </div>
            <div style={{ flex: 1, height: 6, background: 'var(--prism-border)', borderRadius: 3 }}>
              <div
                style={{
                  height: '100%',
                  borderRadius: 3,
                  background: barColor,
                  width: `${skill.passRate * 100}%`,
                  transition: 'width 0.5s ease',
                }}
              />
            </div>
            <div
              style={{
                fontSize: 12,
                fontWeight: 600,
                fontFamily: "'JetBrains Mono', monospace",
                color: 'var(--prism-text)',
                width: 40,
                textAlign: 'right',
              }}
            >
              {(skill.passRate * 100).toFixed(0)}%
            </div>
            <DeltaIndicator delta={skill.delta} />
          </div>
        );
      })}
    </div>
  );
}
