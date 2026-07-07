import { useNavigation, useNavigationDispatch } from '../../context/NavigationContext';
import { useData } from '../../context/DataContext';
import type { ScreenId } from '../../types';

const SCREEN_LABELS: Record<ScreenId, string> = {
  'mission-control': 'Mission Control',
  'eval-explorer': 'Eval Explorer',
  'agent-traces': 'Agent Traces',
  'benchmarks': 'Benchmarks',
  'skill-graph': 'Skill Graph',
};

const ALL_SCREENS: ScreenId[] = ['mission-control', 'eval-explorer', 'agent-traces', 'benchmarks', 'skill-graph'];

export function TopBar() {
  const { activeScreen, breadcrumbs, params } = useNavigation();
  const dispatch = useNavigationDispatch();
  const { loaded } = useData();

  return (
    <header
      style={{
        height: 44,
        flexShrink: 0,
        borderBottom: '1px solid var(--prism-border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 20px',
        background: 'var(--prism-navy)',
      }}
    >
      {/* Breadcrumbs — navigation path + param context */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13 }}>
        {ALL_SCREENS.map((screen, i) => {
          const isActive = activeScreen === screen;
          const isInTrail = breadcrumbs.includes(screen);
          return (
            <span key={screen} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              {i > 0 && <span style={{ color: 'var(--prism-text-muted)' }}>/</span>}
              <button
                onClick={() => dispatch({ type: 'NAVIGATE', screen })}
                style={{
                  border: 'none',
                  background: 'none',
                  cursor: 'pointer',
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 13,
                  fontWeight: isActive ? 600 : 400,
                  color: isActive ? 'var(--prism-text)' : isInTrail ? 'var(--prism-text-dim)' : 'var(--prism-text-muted)',
                  padding: '4px 2px',
                  transition: 'color 150ms',
                }}
                onMouseEnter={(e) => {
                  if (!isActive) e.currentTarget.style.color = 'var(--prism-text-dim)';
                }}
                onMouseLeave={(e) => {
                  if (!isActive) e.currentTarget.style.color = isInTrail ? 'var(--prism-text-dim)' : 'var(--prism-text-muted)';
                }}
              >
                {SCREEN_LABELS[screen]}
              </button>
            </span>
          );
        })}
        {params.skillFilter && (
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ color: 'var(--prism-text-muted)' }}>/</span>
            <span
              style={{
                fontSize: 11,
                fontFamily: "'JetBrains Mono', monospace",
                color: 'var(--prism-teal)',
                padding: '2px 6px',
                background: 'var(--prism-teal-dim)',
                borderRadius: 4,
              }}
            >
              {params.skillFilter.replace('prism-', '')}
            </span>
          </span>
        )}
      </div>

      {/* Right: namespace + avatar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {!loaded && (
          <span
            style={{
              fontSize: 10,
              fontWeight: 600,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              padding: '3px 8px',
              borderRadius: 4,
              color: 'var(--prism-amber)',
              background: 'var(--prism-amber-dim)',
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            Demo Data
          </span>
        )}
        <span
          style={{
            fontSize: 11,
            fontFamily: "'JetBrains Mono', monospace",
            color: 'var(--prism-text-dim)',
            background: 'var(--prism-surface)',
            padding: '4px 10px',
            borderRadius: 12,
            border: '1px solid var(--prism-border)',
          }}
        >
          claude-code &middot; spectrum
        </span>
        <div
          style={{
            width: 24,
            height: 24,
            borderRadius: 6,
            background: 'var(--prism-gradient)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 11,
            fontWeight: 700,
            color: 'var(--prism-navy)',
          }}
        >
          D
        </div>
      </div>
    </header>
  );
}
