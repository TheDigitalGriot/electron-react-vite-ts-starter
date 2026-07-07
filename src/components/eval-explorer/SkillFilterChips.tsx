import { useEval, useEvalDispatch } from '../../context/EvalContext';

export function SkillFilterChips() {
  const { evals, activeSkillFilter } = useEval();
  const dispatch = useEvalDispatch();

  const skills = [...new Set(evals.map(e => e.skill))];
  const allCount = evals.length;

  return (
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 16 }}>
      <button
        onClick={() => dispatch({ type: 'SET_SKILL_FILTER', skill: null })}
        style={{
          padding: '4px 10px',
          borderRadius: 6,
          fontSize: 11,
          fontFamily: "'JetBrains Mono', monospace",
          border: `1px solid ${!activeSkillFilter ? 'var(--prism-teal)' : 'var(--prism-border)'}`,
          background: !activeSkillFilter ? 'var(--prism-teal-dim)' : 'transparent',
          color: !activeSkillFilter ? 'var(--prism-teal)' : 'var(--prism-text-dim)',
          cursor: 'pointer',
          transition: 'all 150ms',
        }}
      >
        All ({allCount})
      </button>
      {skills.map(skill => {
        const isActive = activeSkillFilter === skill;
        const count = evals.filter(e => e.skill === skill).length;
        const displayName = skill.replace('prism-', '');
        return (
          <button
            key={skill}
            onClick={() => dispatch({ type: 'SET_SKILL_FILTER', skill })}
            style={{
              padding: '4px 10px',
              borderRadius: 6,
              fontSize: 11,
              fontFamily: "'JetBrains Mono', monospace",
              border: `1px solid ${isActive ? 'var(--prism-teal)' : 'var(--prism-border)'}`,
              background: isActive ? 'var(--prism-teal-dim)' : 'transparent',
              color: isActive ? 'var(--prism-teal)' : 'var(--prism-text-dim)',
              cursor: 'pointer',
              transition: 'all 150ms',
            }}
          >
            {displayName} ({count})
          </button>
        );
      })}
    </div>
  );
}
