import { SurfaceCard } from '../shared/SurfaceCard';
import { Badge } from '../shared/Badge';
import { useData } from '../../context/DataContext';
import { useNavigationDispatch } from '../../context/NavigationContext';

const STATUS_COLORS: Record<string, string> = {
  pass: '#4ADE80',
  ok: '#2DD4BF',
  run: '#4A9EFF',
  warn: '#FBB040',
  fail: '#EF4444',
};

const TYPE_COLORS: Record<string, string> = {
  EVAL: '#2DD4BF',
  TOOL: '#4A9EFF',
  SPAWN: '#4A9EFF',
  BENCH: '#FBB040',
  COMPARE: '#4ADE80',
  GRADE: '#2DD4BF',
};

export function LiveFeed() {
  const { liveFeed: LIVE_FEED } = useData();
  const navDispatch = useNavigationDispatch();
  return (
    <SurfaceCard
      title="Live Feed"
      headerRight={
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              background: '#4ADE80',
              display: 'inline-block',
              animation: 'pulse 2s ease-in-out infinite',
            }}
          />
          <span style={{ fontSize: 11, color: 'var(--prism-text-muted)' }}>Live</span>
          <button
            onClick={() => navDispatch({ type: 'NAVIGATE', screen: 'agent-traces' })}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--prism-teal)',
              fontSize: 10,
              cursor: 'pointer',
              fontFamily: "'JetBrains Mono', monospace",
              padding: '2px 4px',
            }}
          >
            View All →
          </button>
          <style>{`@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }`}</style>
        </div>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 0, margin: '-16px', padding: 0 }}>
        {LIVE_FEED.map((event, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              gap: 10,
              padding: '8px 16px',
              borderBottom: '1px solid var(--prism-border)',
              borderLeft: `2px solid ${STATUS_COLORS[event.status] || 'var(--prism-border)'}`,
              fontSize: 12,
              animation: i === 0 ? 'slideIn 200ms ease-out, tealFlash 500ms ease-out' : undefined,
            }}
          >
            <Badge label={event.type} color={TYPE_COLORS[event.type]} size="sm" />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ color: 'var(--prism-text)', lineHeight: 1.4 }}>{event.action}</div>
              <div style={{ display: 'flex', gap: 8, marginTop: 2 }}>
                <span style={{ color: 'var(--prism-text-muted)', fontFamily: "'JetBrains Mono', monospace", fontSize: 10 }}>
                  {event.time}
                </span>
                <span style={{ color: 'var(--prism-text-muted)', fontSize: 10 }}>{event.agent}</span>
              </div>
            </div>
          </div>
        ))}
        <style>{`
          @keyframes slideIn { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: translateY(0); } }
          @keyframes tealFlash { 0% { border-left-color: #2DD4BF; box-shadow: inset 3px 0 8px rgba(45,212,191,0.25); } 100% { border-left-color: inherit; box-shadow: none; } }
        `}</style>
      </div>
    </SurfaceCard>
  );
}
