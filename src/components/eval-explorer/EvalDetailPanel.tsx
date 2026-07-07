import { useEval, useEvalDispatch } from '../../context/EvalContext';
import { useNavigationDispatch } from '../../context/NavigationContext';
import { ComparatorVerdict } from './ComparatorVerdict';
import { ExpectationsPanel } from './ExpectationsPanel';
import type { EvalCase } from '../../types';

interface ScoreCardProps {
  label: string;
  version: string;
  score: number;
  tokens: number;
  time: number;
  accentColor: string;
}

function ScoreCard({ label, version, score, tokens, time, accentColor }: ScoreCardProps) {
  return (
    <div
      style={{
        flex: 1,
        background: 'var(--prism-navy-light)',
        borderRadius: 8,
        padding: '12px 14px',
        border: `1px solid ${accentColor}44`,
        borderTop: `2px solid ${accentColor}`,
      }}
    >
      <div style={{ fontSize: 10, color: 'var(--prism-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>
        {label}
      </div>
      <div style={{ fontSize: 11, fontFamily: "'JetBrains Mono', monospace", color: 'var(--prism-text-dim)', marginBottom: 8 }}>
        {version}
      </div>
      <div style={{ fontSize: 24, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", color: accentColor, marginBottom: 8 }}>
        {score.toFixed(1)}<span style={{ fontSize: 14, color: 'var(--prism-text-muted)' }}>/5</span>
      </div>
      <div style={{ fontSize: 10, fontFamily: "'JetBrains Mono', monospace", color: 'var(--prism-text-muted)', display: 'flex', flexDirection: 'column', gap: 2 }}>
        <span>{Math.round(tokens / 1000)}K tokens</span>
        <span>{time.toFixed(1)}s</span>
      </div>
    </div>
  );
}

export function EvalDetailPanel() {
  const { evals, selectedEvalId } = useEval();
  const dispatch = useEvalDispatch();
  const navDispatch = useNavigationDispatch();

  const evalCase: EvalCase | undefined = evals.find(e => e.id === selectedEvalId);
  if (!evalCase) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Close button */}
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button
          onClick={() => dispatch({ type: 'CLOSE_DETAIL' })}
          style={{
            background: 'var(--prism-surface)',
            border: '1px solid var(--prism-border)',
            borderRadius: 6,
            padding: '4px 12px',
            fontSize: 12,
            color: 'var(--prism-text-dim)',
            cursor: 'pointer',
          }}
        >
          Close
        </button>
      </div>

      {/* Header */}
      <div>
        <div style={{ fontSize: 11, color: 'var(--prism-text-muted)', fontFamily: "'JetBrains Mono', monospace", marginBottom: 4 }}>
          EVAL #{evalCase.id}
        </div>
        <h3 style={{ fontSize: 16, fontWeight: 600, lineHeight: 1.4 }}>
          {evalCase.prompt}
        </h3>
      </div>

      {/* Score Comparison */}
      <div style={{ display: 'flex', gap: 10 }}>
        <ScoreCard
          label="Current"
          version="v2.4.9 (with_skill)"
          score={evalCase.withSkillScore}
          tokens={evalCase.tokens.withSkill}
          time={evalCase.time.withSkill}
          accentColor="#4ADE80"
        />
        <ScoreCard
          label="Baseline"
          version="v2.4.8 (old_skill)"
          score={evalCase.oldSkillScore}
          tokens={evalCase.tokens.oldSkill}
          time={evalCase.time.oldSkill}
          accentColor="#FBB040"
        />
        <ScoreCard
          label="No Skill"
          version="Base Claude"
          score={evalCase.withoutSkillScore}
          tokens={evalCase.tokens.withoutSkill}
          time={evalCase.time.withoutSkill}
          accentColor="#64748B"
        />
      </div>

      {/* View Trace */}
      <button
        onClick={() =>
          navDispatch({
            type: 'NAVIGATE',
            screen: 'agent-traces',
            params: { traceRunId: evalCase.id },
          })
        }
        style={{
          background: 'var(--prism-surface)',
          border: '1px solid var(--prism-teal)',
          borderRadius: 6,
          padding: '6px 14px',
          fontSize: 11,
          fontWeight: 600,
          color: 'var(--prism-teal)',
          cursor: 'pointer',
          fontFamily: "'JetBrains Mono', monospace",
          alignSelf: 'flex-start',
        }}
      >
        View Trace →
      </button>

      {/* Comparator Verdict */}
      <ComparatorVerdict winner={evalCase.comparatorWinner} />

      {/* Expectations */}
      <ExpectationsPanel expectations={evalCase.expectations} />
    </div>
  );
}
