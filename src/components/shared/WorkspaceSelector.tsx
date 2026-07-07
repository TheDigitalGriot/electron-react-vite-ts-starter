import { useData, useLoadWorkspace } from '../../context/DataContext';

export function WorkspaceSelector() {
  const { loaded, workspacePath, error } = useData();
  const loadWorkspace = useLoadWorkspace();

  const handleSelect = async () => {
    try {
      const dirPath = await window.evalAPI.selectDirectory();
      if (dirPath) {
        await loadWorkspace(dirPath);
      }
    } catch {
      // User cancelled or IPC not available
    }
  };

  return (
    <div style={{ padding: '8px 12px' }}>
      <button
        onClick={handleSelect}
        style={{
          width: '100%',
          padding: '6px 10px',
          background: 'var(--prism-surface)',
          border: '1px solid var(--prism-border)',
          borderRadius: 6,
          color: 'var(--prism-text-dim)',
          fontSize: 11,
          cursor: 'pointer',
          fontFamily: "'JetBrains Mono', monospace",
          textAlign: 'left',
        }}
      >
        {loaded ? '✓ Workspace loaded' : '📂 Open Workspace'}
      </button>
      {workspacePath && (
        <div
          style={{
            fontSize: 9,
            color: 'var(--prism-text-muted)',
            marginTop: 4,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          {workspacePath}
        </div>
      )}
      {error && (
        <div style={{ fontSize: 9, color: 'var(--prism-red)', marginTop: 4 }}>{error}</div>
      )}
    </div>
  );
}
