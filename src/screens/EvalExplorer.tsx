import { SpectralBar } from '../components/shared/SpectralBar';
import { EvalProvider, useEval, useFilteredEvals } from '../context/EvalContext';
import { SkillFilterChips } from '../components/eval-explorer/SkillFilterChips';
import { EvalCard } from '../components/eval-explorer/EvalCard';
import { EvalDetailPanel } from '../components/eval-explorer/EvalDetailPanel';
import { useNavigation } from '../context/NavigationContext';

function EvalExplorerContent() {
  const { detailOpen } = useEval();
  const filteredEvals = useFilteredEvals();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, height: '100%' }}>
      {/* Header */}
      <div>
        <h1 style={{ fontSize: 22, fontWeight: 600, marginBottom: 4 }}>Eval Explorer</h1>
        <p style={{ fontSize: 13, color: 'var(--prism-text-dim)', marginBottom: 10 }}>
          Browse and inspect individual eval cases
        </p>
        <SpectralBar maxWidth={240} />
      </div>

      {/* Filter Chips */}
      <SkillFilterChips />

      {/* Main content: list + detail */}
      <div style={{ display: 'flex', gap: 16, flex: 1, minHeight: 0 }}>
        {/* Eval list */}
        <div
          style={{
            width: detailOpen ? 360 : '100%',
            flexShrink: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            overflowY: 'auto',
            transition: 'width 200ms ease',
          }}
        >
          {filteredEvals.map(evalCase => (
            <EvalCard key={evalCase.id} evalCase={evalCase} />
          ))}
          {filteredEvals.length === 0 && (
            <div style={{ textAlign: 'center', color: 'var(--prism-text-muted)', padding: 40, fontSize: 13 }}>
              No eval cases match the current filter.
            </div>
          )}
        </div>

        {/* Detail panel */}
        {detailOpen && (
          <div style={{ flex: 1, minWidth: 0, overflowY: 'auto' }}>
            <EvalDetailPanel />
          </div>
        )}
      </div>
    </div>
  );
}

export function EvalExplorer() {
  const { params } = useNavigation();
  return (
    <EvalProvider initialSkillFilter={params.skillFilter}>
      <EvalExplorerContent />
    </EvalProvider>
  );
}
