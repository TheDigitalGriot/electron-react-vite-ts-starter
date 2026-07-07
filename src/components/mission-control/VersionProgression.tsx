import { useEffect, useState } from 'react';
import { SurfaceCard } from '../shared/SurfaceCard';
import { useNavigationDispatch } from '../../context/NavigationContext';

interface VersionProgressionProps {
  data: { version: string; passRate: number }[];
}

const BAR_COLORS = ['#4A9EFF', '#4A9EFF', '#2DD4BF', '#2DD4BF', 'url(#spectralGradient)'];

export function VersionProgression({ data }: VersionProgressionProps) {
  const dispatch = useNavigationDispatch();
  const maxRate = Math.max(...data.map(d => d.passRate));
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <SurfaceCard title="Version Progression">
      <svg width="0" height="0">
        <defs>
          <linearGradient id="spectralGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4A9EFF" />
            <stop offset="33%" stopColor="#2DD4BF" />
            <stop offset="66%" stopColor="#4ADE80" />
            <stop offset="100%" stopColor="#FBB040" />
          </linearGradient>
        </defs>
      </svg>
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          gap: 24,
          height: 180,
          padding: '16px 0 0',
        }}
      >
        {data.map((item, i) => {
          const barHeight = (item.passRate / maxRate) * 140;
          const isLatest = i === data.length - 1;
          const fill = BAR_COLORS[i] || '#4A9EFF';

          return (
            <button
              key={item.version}
              onClick={() =>
                dispatch({
                  type: 'NAVIGATE',
                  screen: 'benchmarks',
                  params: { selectedVersion: item.version },
                })
              }
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 6,
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
              }}
            >
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  fontFamily: "'JetBrains Mono', monospace",
                  color: 'var(--prism-text)',
                }}
              >
                {Math.round(item.passRate * 100)}%
              </span>
              <div
                style={{
                  width: 48,
                  height: mounted ? barHeight : 0,
                  borderRadius: '6px 6px 2px 2px',
                  background: fill,
                  boxShadow: isLatest ? '0 0 12px rgba(74, 222, 128, 0.3)' : undefined,
                  transition: `height 500ms ease ${i * 80}ms`,
                }}
              />
              <span
                style={{
                  fontSize: 11,
                  fontFamily: "'JetBrains Mono', monospace",
                  color: 'var(--prism-text-muted)',
                }}
              >
                {item.version}
              </span>
            </button>
          );
        })}
      </div>
    </SurfaceCard>
  );
}
