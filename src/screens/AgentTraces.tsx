import { TraceProvider } from '../context/TraceContext';
import { DagCanvas } from '../components/traces/DagCanvas';
import { PlaybackControls } from '../components/traces/PlaybackControls';
import { StepDetailPanel } from '../components/traces/StepDetailPanel';
import { SpectralBar } from '../components/shared/SpectralBar';

function AgentTracesContent() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, height: '100%' }}>
      {/* Header */}
      <div>
        <h1 style={{ fontSize: 22, fontWeight: 600, marginBottom: 4 }}>Agent Traces</h1>
        <p style={{ fontSize: 13, color: 'var(--prism-text-dim)', marginBottom: 10 }}>
          DAG flow visualization of the eval pipeline
        </p>
        <SpectralBar maxWidth={220} />
      </div>

      {/* Main: DAG + Detail Panel */}
      <div style={{ display: 'flex', gap: 16, flex: 1, minHeight: 0 }}>
        {/* DAG Canvas */}
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div
            style={{
              flex: 1,
              background: 'var(--prism-surface)',
              borderRadius: 10,
              border: '1px solid var(--prism-border)',
              padding: 16,
              overflow: 'auto',
            }}
          >
            <DagCanvas />
          </div>
          <PlaybackControls />
        </div>

        {/* Step Detail Panel */}
        <div
          style={{
            width: 280,
            flexShrink: 0,
            background: 'var(--prism-surface)',
            borderRadius: 10,
            border: '1px solid var(--prism-border)',
            padding: 16,
            overflowY: 'auto',
          }}
        >
          <StepDetailPanel />
        </div>
      </div>
    </div>
  );
}

export function AgentTraces() {
  return (
    <TraceProvider>
      <AgentTracesContent />
    </TraceProvider>
  );
}
