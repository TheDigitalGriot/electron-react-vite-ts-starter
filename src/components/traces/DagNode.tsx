import type { TraceStep } from '../../types';

interface DagNodeProps {
  step: TraceStep;
  x: number;
  y: number;
  isActive: boolean;
  isRunning: boolean;
  isSelected: boolean;
  onClick: () => void;
}

export function DagNode({ step, x, y, isActive, isRunning, isSelected, onClick }: DagNodeProps) {
  const radius = 24;
  const statusColor = isActive ? (isRunning ? '#FBB040' : '#4ADE80') : '#2A3F5F';

  return (
    <g
      onClick={onClick}
      style={{ cursor: 'pointer' }}
    >
      {/* Glow ring for running state */}
      {isRunning && (
        <circle cx={x} cy={y} r={radius + 8} fill="none" stroke={step.color} strokeWidth={2} opacity={0.2}>
          <animate attributeName="r" values={`${radius + 4};${radius + 12};${radius + 4}`} dur="2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.3;0.1;0.3" dur="2s" repeatCount="indefinite" />
        </circle>
      )}

      {/* Main circle */}
      <circle
        cx={x}
        cy={y}
        r={radius}
        fill={isActive ? `${step.color}38` : '#1E293B'}
        stroke={isSelected ? step.color : (isActive ? step.color : '#2A3F5F')}
        strokeWidth={isSelected ? 2.5 : 1.5}
        strokeDasharray={isActive ? 'none' : '4 3'}
        style={{ transition: 'fill 300ms, stroke 300ms' }}
      />

      {/* Status dot */}
      <circle
        cx={x + radius - 4}
        cy={y - radius + 4}
        r={4}
        fill={statusColor}
        stroke="#0F172A"
        strokeWidth={1.5}
      />

      {/* Agent name */}
      <text
        x={x}
        y={y - 3}
        textAnchor="middle"
        style={{
          fontSize: 9,
          fontFamily: "'JetBrains Mono', monospace",
          fontWeight: 700,
          fill: isActive ? '#E2E8F0' : '#64748B',
        }}
      >
        {step.agent}
      </text>

      {/* Action label */}
      <text
        x={x}
        y={y + 10}
        textAnchor="middle"
        style={{
          fontSize: 7,
          fontFamily: "'JetBrains Mono', monospace",
          fill: '#64748B',
        }}
      >
        {step.action.length > 18 ? step.action.slice(0, 16) + '..' : step.action}
      </text>
    </g>
  );
}
