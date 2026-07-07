import { SurfaceCard } from '../shared/SurfaceCard';
import { Badge } from '../shared/Badge';
import { PassRateRing } from '../shared/PassRateRing';
import { DeltaIndicator } from '../shared/DeltaIndicator';
import { useNavigationDispatch } from '../../context/NavigationContext';
import { useData } from '../../context/DataContext';

export function SkillPerformanceTable() {
  const dispatch = useNavigationDispatch();
  const { skills } = useData();
  const sorted = [...skills].sort((a, b) => b.passRate - a.passRate);

  return (
    <SurfaceCard
      title="Skill Performance"
      headerRight={
        <div style={{ display: 'flex', gap: 6 }}>
          <Badge label="CAP" color="#4A9EFF" />
          <Badge label="PREF" color="#FBB040" />
        </div>
      }
    >
      <div style={{ maxHeight: 340, overflowY: 'auto', margin: '-16px', padding: '0' }}>
        {sorted.map((skill) => (
          <button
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
              gap: 14,
              width: '100%',
              padding: '10px 16px',
              border: 'none',
              borderBottom: '1px solid var(--prism-border)',
              background: 'transparent',
              cursor: 'pointer',
              transition: 'background 150ms',
              textAlign: 'left',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--prism-surface-hover)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
            }}
          >
            <PassRateRing rate={skill.passRate} size={36} strokeWidth={3} />

            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  fontFamily: "'JetBrains Mono', monospace",
                  color: 'var(--prism-text)',
                }}
              >
                {skill.name}
              </div>
              <div style={{ fontSize: 11, color: 'var(--prism-text-muted)' }}>
                {skill.evals} evals &middot; {skill.lastRun}
              </div>
            </div>

            <DeltaIndicator delta={skill.delta} />

            <Badge
              label={skill.type === 'capability' ? 'CAP' : 'PREF'}
              color={skill.type === 'capability' ? '#4A9EFF' : '#FBB040'}
            />
          </button>
        ))}
      </div>
    </SurfaceCard>
  );
}
