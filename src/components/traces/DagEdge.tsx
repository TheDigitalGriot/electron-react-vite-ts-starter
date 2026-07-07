interface DagEdgeProps {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  isActive: boolean;
}

export function DagEdge({ x1, y1, x2, y2, isActive }: DagEdgeProps) {
  const nodeRadius = 24;
  const startY = y1 + nodeRadius;
  const endY = y2 - nodeRadius;

  return (
    <line
      x1={x1}
      y1={startY}
      x2={x2}
      y2={endY}
      stroke={isActive ? '#2DD4BF' : '#2A3F5F'}
      strokeWidth={isActive ? 2 : 1}
      strokeDasharray={isActive ? 'none' : '4 3'}
      opacity={isActive ? 0.88 : 0.5}
      style={{ transition: 'stroke 300ms, opacity 300ms' }}
    />
  );
}
