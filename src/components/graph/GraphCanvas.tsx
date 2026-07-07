import { GraphNode } from './GraphNode';
import type { Skill } from '../../types';

interface GraphCanvasProps {
  skills: Skill[];
  selectedSkill: Skill | null;
  onSelectSkill: (skill: Skill | null) => void;
}

export function GraphCanvas({ skills, selectedSkill, onSelectSkill }: GraphCanvasProps) {
  const centerX = 320;
  const centerY = 300;
  const orbitRadius = 200;

  const nodes = skills.map((skill, i) => {
    const angle = (i / skills.length) * Math.PI * 2 - Math.PI / 2;
    return {
      skill,
      x: centerX + Math.cos(angle) * orbitRadius,
      y: centerY + Math.sin(angle) * orbitRadius,
      color: skill.type === 'capability' ? 'var(--prism-blue)' : 'var(--prism-amber)',
      rawColor: skill.type === 'capability' ? '#4A9EFF' : '#FBB040',
    };
  });

  return (
    <div
      style={{
        background: 'var(--prism-surface)',
        borderRadius: 12,
        border: '1px solid var(--prism-border)',
        position: 'relative',
        minHeight: 600,
      }}
    >
      <svg width="100%" height="600" viewBox="0 0 640 600" style={{ overflow: 'visible' }}>
        {/* Edges from center to all nodes */}
        {nodes.map((node, i) => (
          <line
            key={i}
            x1={centerX}
            y1={centerY}
            x2={node.x}
            y2={node.y}
            stroke={node.rawColor + '33'}
            strokeWidth={1}
            strokeDasharray="3 3"
          />
        ))}

        {/* Center prism meta-router node */}
        <g
          onClick={() => {
            const prismSkill = skills.find((s) => s.name === 'prism');
            onSelectSkill(prismSkill || null);
          }}
          style={{ cursor: 'pointer' }}
        >
          <circle
            cx={centerX}
            cy={centerY}
            r={30}
            fill="#2DD4BF22"
            stroke="#2DD4BF"
            strokeWidth={2}
          />
          <text
            x={centerX}
            y={centerY + 3}
            textAnchor="middle"
            fill="#2DD4BF"
            fontSize="10"
            fontWeight="700"
            fontFamily="'JetBrains Mono', monospace"
          >
            prism
          </text>
        </g>

        {/* Skill nodes */}
        {nodes.map((node, i) => (
          <GraphNode
            key={i}
            skill={node.skill}
            x={node.x}
            y={node.y}
            color={node.rawColor}
            isSelected={selectedSkill?.name === node.skill.name}
            onClick={() => onSelectSkill(node.skill)}
          />
        ))}
      </svg>
    </div>
  );
}
