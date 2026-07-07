import { Badge } from '../shared/Badge';
import { useEval, useEvalDispatch } from '../../context/EvalContext';
import type { EvalCase } from '../../types';

interface EvalCardProps {
  evalCase: EvalCase;
}

export function EvalCard({ evalCase }: EvalCardProps) {
  const { selectedEvalId } = useEval();
  const dispatch = useEvalDispatch();
  const isSelected = selectedEvalId === evalCase.id;
  const passCount = evalCase.expectations.filter(e => e.passed).length;
  const totalCount = evalCase.expectations.length;
  const isWin = evalCase.comparatorWinner === 'with_skill';

  return (
    <button
      onClick={() => dispatch({ type: 'SELECT_EVAL', evalId: evalCase.id })}
      style={{
        display: 'block',
        width: '100%',
        textAlign: 'left',
        padding: '12px 14px',
        background: isSelected ? 'var(--prism-surface-hover)' : 'var(--prism-surface)',
        border: `1px solid ${isSelected ? 'var(--prism-blue)' : 'var(--prism-border)'}`,
        borderRadius: 8,
        cursor: 'pointer',
        transition: 'all 150ms',
      }}
      onMouseEnter={(e) => {
        if (!isSelected) e.currentTarget.style.borderColor = 'var(--prism-border-light)';
      }}
      onMouseLeave={(e) => {
        if (!isSelected) e.currentTarget.style.borderColor = 'var(--prism-border)';
      }}
    >
      {/* Top row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
        <Badge label={evalCase.skill.replace('prism-', '')} color="#2DD4BF" />
        <span
          style={{
            fontSize: 11,
            fontFamily: "'JetBrains Mono', monospace",
            color: 'var(--prism-text-dim)',
            marginLeft: 'auto',
          }}
        >
          {passCount}/{totalCount}
        </span>
        <Badge label={isWin ? 'WIN' : 'LOSE'} color={isWin ? '#4ADE80' : '#EF4444'} size="sm" />
      </div>

      {/* Prompt */}
      <div
        style={{
          fontSize: 13,
          color: 'var(--prism-text)',
          lineHeight: 1.4,
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          marginBottom: 8,
        }}
      >
        {evalCase.prompt}
      </div>

      {/* Bottom stats */}
      <div
        style={{
          display: 'flex',
          gap: 12,
          fontSize: 11,
          fontFamily: "'JetBrains Mono', monospace",
          color: 'var(--prism-text-muted)',
        }}
      >
        <span>{evalCase.withSkillScore.toFixed(1)}/5</span>
        <span>{Math.round(evalCase.tokens.withSkill / 1000)}K tok</span>
        <span>{evalCase.time.withSkill.toFixed(1)}s</span>
      </div>
    </button>
  );
}
