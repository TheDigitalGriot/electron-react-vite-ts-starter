import type { Skill } from '../../types';

interface GraphNodeProps {
  skill: Skill;
  x: number;
  y: number;
  color: string;
  isSelected: boolean;
  onClick: () => void;
}

export function GraphNode({ skill, x, y, color, isSelected, onClick }: GraphNodeProps) {
  const nodeSize = 16 + skill.passRate * 12;

  return (
    <g onClick={onClick} style={{ cursor: 'pointer' }}>
      {/* Outer circle */}
      <circle
        cx={x}
        cy={y}
        r={nodeSize}
        fill={color + '22'}
        stroke={isSelected ? color : color + '66'}
        strokeWidth={isSelected ? 2.5 : 1.5}
      />
      {/* Pass rate fill level */}
      <circle cx={x} cy={y} r={nodeSize * skill.passRate} fill={color + '33'} />
      {/* Skill name */}
      <text
        x={x}
        y={y - 4}
        textAnchor="middle"
        fill="var(--prism-text)"
        fontSize="8"
        fontWeight="600"
        fontFamily="'JetBrains Mono', monospace"
      >
        {skill.name.replace('prism-', '')}
      </text>
      {/* Pass rate */}
      <text
        x={x}
        y={y + 8}
        textAnchor="middle"
        fill="var(--prism-text-muted)"
        fontSize="8"
        fontFamily="'JetBrains Mono', monospace"
      >
        {(skill.passRate * 100).toFixed(0)}%
      </text>
    </g>
  );
}
