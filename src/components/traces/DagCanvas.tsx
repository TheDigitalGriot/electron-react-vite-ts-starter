import { useTrace, useTraceDispatch, useActiveSteps, useRunningSteps } from '../../context/TraceContext';
import { DagNode } from './DagNode';
import { DagEdge } from './DagEdge';

// Fixed DAG layout positions for the eval pipeline topology
// Orchestrator → fork → with_skill(load,execute,output) + old_skill(load,execute,output) → join → Grader → Comparator → Analyzer → Aggregator
const NODE_POSITIONS: Record<number, { x: number; y: number }> = {
  1:  { x: 300, y: 40 },   // Orchestrator
  2:  { x: 180, y: 120 },  // with_skill load
  3:  { x: 420, y: 120 },  // old_skill load
  4:  { x: 180, y: 200 },  // with_skill execute
  5:  { x: 420, y: 200 },  // old_skill execute
  6:  { x: 180, y: 280 },  // with_skill output
  7:  { x: 420, y: 280 },  // old_skill output
  8:  { x: 300, y: 360 },  // Grader
  9:  { x: 300, y: 440 },  // Comparator
  10: { x: 300, y: 520 },  // Analyzer
  11: { x: 300, y: 600 },  // Aggregator
};

// Edges: [sourceId, targetId]
const EDGES: [number, number][] = [
  [1, 2], [1, 3],     // Orchestrator → fork
  [2, 4], [3, 5],     // load → execute
  [4, 6], [5, 7],     // execute → output
  [6, 8], [7, 8],     // output → join (Grader)
  [8, 9],             // Grader → Comparator
  [9, 10],            // Comparator → Analyzer
  [10, 11],           // Analyzer → Aggregator
];

export function DagCanvas() {
  const { steps, selectedStep } = useTrace();
  const dispatch = useTraceDispatch();
  const activeSteps = useActiveSteps();
  const runningSteps = useRunningSteps();

  const activeIds = new Set(activeSteps.map(s => s.id));
  const runningIds = new Set(runningSteps.map(s => s.id));

  return (
    <svg viewBox="0 0 600 660" style={{ width: '100%', height: '100%', maxHeight: 'calc(100vh - 240px)' }}>
      {/* Edges */}
      {EDGES.map(([srcId, tgtId]) => {
        const src = NODE_POSITIONS[srcId];
        const tgt = NODE_POSITIONS[tgtId];
        const isActive = activeIds.has(srcId) && activeIds.has(tgtId);
        return (
          <DagEdge
            key={`${srcId}-${tgtId}`}
            x1={src.x}
            y1={src.y}
            x2={tgt.x}
            y2={tgt.y}
            isActive={isActive}
          />
        );
      })}

      {/* Nodes */}
      {steps.map(step => {
        const pos = NODE_POSITIONS[step.id];
        if (!pos) return null;
        return (
          <DagNode
            key={step.id}
            step={step}
            x={pos.x}
            y={pos.y}
            isActive={activeIds.has(step.id)}
            isRunning={runningIds.has(step.id)}
            isSelected={selectedStep?.id === step.id}
            onClick={() => dispatch({ type: 'SELECT_STEP', step })}
          />
        );
      })}
    </svg>
  );
}
