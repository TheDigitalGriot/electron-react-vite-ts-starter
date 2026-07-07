import { useNavigation, useNavigationDispatch } from '../../context/NavigationContext';
import { useData } from '../../context/DataContext';
import { WorkspaceSelector } from '../shared/WorkspaceSelector';
import type { ScreenId } from '../../types';

const NAV_ITEMS: { id: ScreenId; icon: string; label: string }[] = [
  { id: 'mission-control', icon: '\u25C6', label: 'Mission Control' },
  { id: 'eval-explorer', icon: '\u2B21', label: 'Eval Explorer' },
  { id: 'agent-traces', icon: '\u25CE', label: 'Agent Traces' },
  { id: 'benchmarks', icon: '\u25A7', label: 'Benchmarks' },
  { id: 'skill-graph', icon: '\u25C8', label: 'Skill Graph' },
];

export function Sidebar() {
  const { activeScreen } = useNavigation();
  const dispatch = useNavigationDispatch();
  const { skills } = useData();

  const totalEvals = skills.reduce((sum, s) => sum + s.evals, 0);

  return (
    <aside
      style={{
        width: 220,
        flexShrink: 0,
        background: 'var(--prism-navy-mid)',
        borderRight: '1px solid var(--prism-border)',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
      }}
    >
      {/* Logo */}
      <div
        style={{
          padding: '18px 16px',
          borderBottom: '1px solid var(--prism-border)',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: 8,
            background: 'var(--prism-gradient)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: "'JetBrains Mono', monospace",
            fontWeight: 700,
            fontSize: 16,
            color: 'var(--prism-navy)',
          }}
        >
          P
        </div>
        <div>
          <div style={{ fontWeight: 600, fontSize: 14, lineHeight: 1.2 }}>Prism Admin</div>
          <div
            style={{
              fontSize: 11,
              color: 'var(--prism-text-muted)',
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            v2.4.9 &middot; spectrum
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav style={{ flex: 1, padding: '8px 0', overflowY: 'auto' }}>
        {NAV_ITEMS.map((item) => {
          const isActive = activeScreen === item.id;
          return (
            <button
              key={item.id}
              onClick={() => dispatch({ type: 'NAVIGATE', screen: item.id })}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                width: '100%',
                padding: '10px 16px',
                border: 'none',
                cursor: 'pointer',
                fontSize: 13,
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: isActive ? 600 : 400,
                color: isActive ? 'var(--prism-text)' : 'var(--prism-text-dim)',
                background: isActive ? 'var(--prism-surface)' : 'transparent',
                borderLeft: isActive
                  ? '3px solid transparent'
                  : '3px solid transparent',
                borderImage: isActive ? 'var(--prism-gradient) 1' : 'none',
                transition: 'background 150ms, color 150ms',
                textAlign: 'left',
              }}
              onMouseEnter={(e) => {
                if (!isActive) e.currentTarget.style.background = 'var(--prism-surface-hover)';
              }}
              onMouseLeave={(e) => {
                if (!isActive) e.currentTarget.style.background = 'transparent';
              }}
            >
              <span style={{ fontSize: 16, opacity: isActive ? 1 : 0.5 }}>{item.icon}</span>
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Status Footer */}
      <div
        style={{
          padding: '12px 16px',
          borderTop: '1px solid var(--prism-border)',
          fontSize: 11,
          color: 'var(--prism-text-muted)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              background: 'var(--prism-green)',
              display: 'inline-block',
            }}
          />
          Last scan: 2h ago
        </div>
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10 }}>
          {skills.length} skills &middot; {totalEvals} evals
        </div>
      </div>

      {/* Workspace Selector */}
      <WorkspaceSelector />
    </aside>
  );
}
