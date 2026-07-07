import { useTrace, useTraceDispatch } from '../../context/TraceContext';

export function PlaybackControls() {
  const { playhead, playing, speed, maxTime } = useTrace();
  const dispatch = useTraceDispatch();

  const speeds = [1, 2, 4];

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '10px 16px',
        background: 'var(--prism-surface)',
        borderRadius: 10,
        border: '1px solid var(--prism-border)',
      }}
    >
      {/* Reset */}
      <button
        onClick={() => dispatch({ type: 'RESET' })}
        style={{
          background: 'none',
          border: '1px solid var(--prism-border)',
          borderRadius: 6,
          padding: '4px 8px',
          fontSize: 14,
          color: 'var(--prism-text-dim)',
          cursor: 'pointer',
        }}
        title="Reset"
      >
        {'\u27F2'}
      </button>

      {/* Play/Pause */}
      <button
        onClick={() => dispatch({ type: playing ? 'PAUSE' : 'PLAY' })}
        style={{
          background: playing ? 'var(--prism-amber-dim)' : 'var(--prism-blue-dim)',
          border: `1px solid ${playing ? 'var(--prism-amber)' : 'var(--prism-blue)'}`,
          borderRadius: 6,
          padding: '4px 14px',
          fontSize: 12,
          fontWeight: 600,
          color: playing ? 'var(--prism-amber)' : 'var(--prism-blue)',
          cursor: 'pointer',
          fontFamily: "'JetBrains Mono', monospace",
        }}
      >
        {playing ? '\u275A\u275A Pause' : '\u25B6 Play'}
      </button>

      {/* Skip to End */}
      <button
        onClick={() => dispatch({ type: 'SKIP_TO_END' })}
        style={{
          background: 'none',
          border: '1px solid var(--prism-border)',
          borderRadius: 6,
          padding: '4px 8px',
          fontSize: 14,
          color: 'var(--prism-text-dim)',
          cursor: 'pointer',
        }}
        title="Skip to End"
      >
        {'\u27F6\u23F8'}
      </button>

      {/* Timeline Scrubber */}
      <div style={{ flex: 1, position: 'relative' }}>
        <input
          type="range"
          min={0}
          max={maxTime}
          step={0.1}
          value={playhead}
          onChange={(e) => dispatch({ type: 'SET_PLAYHEAD', time: parseFloat(e.target.value) })}
          style={{
            width: '100%',
            height: 4,
            appearance: 'none',
            background: `linear-gradient(90deg, #4A9EFF ${(playhead / maxTime) * 100}%, #2A3F5F ${(playhead / maxTime) * 100}%)`,
            borderRadius: 2,
            outline: 'none',
            cursor: 'pointer',
          }}
        />
      </div>

      {/* Time Display */}
      <span
        style={{
          fontSize: 11,
          fontFamily: "'JetBrains Mono', monospace",
          color: 'var(--prism-text-dim)',
          whiteSpace: 'nowrap',
        }}
      >
        {playhead.toFixed(1)}s / {maxTime.toFixed(1)}s
      </span>

      {/* Speed Buttons */}
      <div style={{ display: 'flex', gap: 4 }}>
        {speeds.map(s => (
          <button
            key={s}
            onClick={() => dispatch({ type: 'SET_SPEED', speed: s })}
            style={{
              background: speed === s ? 'var(--prism-teal-dim)' : 'transparent',
              border: `1px solid ${speed === s ? 'var(--prism-teal)' : 'var(--prism-border)'}`,
              borderRadius: 4,
              padding: '2px 8px',
              fontSize: 11,
              fontFamily: "'JetBrains Mono', monospace",
              fontWeight: 600,
              color: speed === s ? 'var(--prism-teal)' : 'var(--prism-text-muted)',
              cursor: 'pointer',
            }}
          >
            {s}x
          </button>
        ))}
      </div>
    </div>
  );
}
