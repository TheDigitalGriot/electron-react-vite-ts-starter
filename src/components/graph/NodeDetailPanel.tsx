import { Badge } from '../shared/Badge';
import { DeltaIndicator } from '../shared/DeltaIndicator';
import { useNavigationDispatch } from '../../context/NavigationContext';
import type { Skill } from '../../types';

interface NodeDetailPanelProps {
  skill: Skill | null;
  color: string;
  withoutSkillRate?: number;
}

export function NodeDetailPanel({ skill, color, withoutSkillRate = 0.38 }: NodeDetailPanelProps) {
  const dispatch = useNavigationDispatch();
  return (
    <div
      style={{
        width: 260,
        flexShrink: 0,
        borderLeft: '1px solid var(--prism-border)',
        overflow: 'auto',
        padding: 20,
        background: 'var(--prism-navy-mid)',
      }}
    >
      <div
        style={{
          fontSize: 11,
          color: 'var(--prism-text-muted)',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          marginBottom: 12,
        }}
      >
        Node Detail
      </div>
      {skill ? (
        <>
          {/* Skill card */}
          <div
            style={{
              background: 'var(--prism-surface)',
              borderRadius: 10,
              padding: 14,
              border: `1px solid ${color}33`,
              marginBottom: 16,
            }}
          >
            <div
              style={{
                fontSize: 14,
                fontWeight: 700,
                color: 'var(--prism-text)',
                fontFamily: "'JetBrains Mono', monospace",
                marginBottom: 4,
              }}
            >
              {skill.name}
            </div>
            <Badge label={skill.type} color={color} />
          </div>

          {/* Metrics */}
          <div
            style={{
              background: 'var(--prism-surface)',
              borderRadius: 8,
              padding: 12,
              border: '1px solid var(--prism-border)',
              marginBottom: 12,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 12,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ color: 'var(--prism-text-muted)' }}>Pass Rate</span>
              <span style={{ color: 'var(--prism-text)' }}>{(skill.passRate * 100).toFixed(0)}%</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ color: 'var(--prism-text-muted)' }}>Evals</span>
              <span style={{ color: 'var(--prism-text)' }}>{skill.evals}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ color: 'var(--prism-text-muted)' }}>Delta</span>
              <DeltaIndicator delta={skill.delta} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--prism-text-muted)' }}>Tokens</span>
              <span style={{ color: 'var(--prism-text)' }}>{(skill.tokens / 1000).toFixed(0)}K</span>
            </div>
          </div>

          {/* Outgrowth Status */}
          <div
            style={{
              fontSize: 11,
              color: 'var(--prism-text-muted)',
              marginBottom: 8,
            }}
          >
            OUTGROWTH STATUS
          </div>
          <div
            style={{
              background:
                skill.type === 'capability'
                  ? 'var(--prism-green-dim)'
                  : 'var(--prism-navy-light)',
              borderRadius: 8,
              padding: 10,
              border: '1px solid var(--prism-border)',
              fontSize: 11,
              color: 'var(--prism-text-dim)',
              lineHeight: 1.5,
            }}
          >
            {skill.type === 'capability'
              ? `Skill provides ${((skill.passRate - withoutSkillRate) * 100).toFixed(0)}% uplift over base Claude. ${skill.passRate - withoutSkillRate > 0.2 ? 'Still essential.' : 'Gap narrowing — monitor.'}`
              : 'Encoded preference — durable regardless of model capability improvements.'}
          </div>

          {/* View Evals button */}
          <button
            onClick={() =>
              dispatch({
                type: 'NAVIGATE',
                screen: 'eval-explorer',
                params: { skillFilter: skill.name },
              })
            }
            style={{
              marginTop: 12,
              width: '100%',
              background: 'var(--prism-surface)',
              border: '1px solid var(--prism-teal)',
              borderRadius: 6,
              padding: '6px 14px',
              fontSize: 11,
              fontWeight: 600,
              color: 'var(--prism-teal)',
              cursor: 'pointer',
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            View Evals →
          </button>
        </>
      ) : (
        <div
          style={{
            color: 'var(--prism-text-muted)',
            fontSize: 12,
            marginTop: 40,
            textAlign: 'center',
            lineHeight: 1.6,
          }}
        >
          Select a skill node
          <br />
          to view details
        </div>
      )}
    </div>
  );
}
