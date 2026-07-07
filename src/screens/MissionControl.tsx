import { SpectralBar } from '../components/shared/SpectralBar';
import { StatCard } from '../components/shared/StatCard';
import { DeltaIndicator } from '../components/shared/DeltaIndicator';
import { SkillPerformanceTable } from '../components/mission-control/SkillPerformanceTable';
import { LiveFeed } from '../components/mission-control/LiveFeed';
import { VersionProgression } from '../components/mission-control/VersionProgression';
import { useData } from '../context/DataContext';

export function MissionControl() {
  const { skills, benchmark } = useData();
  const avgPassRate = skills.reduce((sum, s) => sum + s.passRate, 0) / skills.length;
  const totalEvals = skills.reduce((sum, s) => sum + s.evals, 0);
  const skillsImproved = skills.filter(s => s.delta > 0).length;
  const totalTokens = skills.reduce((sum, s) => sum + s.tokens, 0);
  const avgDelta = skills.reduce((sum, s) => sum + s.delta, 0) / skills.length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Header */}
      <div>
        <h1 style={{ fontSize: 22, fontWeight: 600, marginBottom: 4 }}>Mission Control</h1>
        <p style={{ fontSize: 13, color: 'var(--prism-text-dim)', marginBottom: 10 }}>
          Operational overview of the Prism plugin eval ecosystem
        </p>
        <SpectralBar maxWidth={280} />
      </div>

      {/* Stat Cards Row */}
      <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
        <StatCard
          icon={'\u25C9'}
          label="Avg Pass Rate"
          value={`${(avgPassRate * 100).toFixed(1)}%`}
          subtitle={<><DeltaIndicator delta={avgDelta} /> vs v2.4.8</>}
          color="var(--prism-green)"
        />
        <StatCard
          icon={'\u25A1'}
          label="Total Evals"
          value={String(totalEvals)}
          subtitle={`${skills.length} skills covered`}
          color="var(--prism-blue)"
        />
        <StatCard
          icon={'\u25B3'}
          label="Skills Improved"
          value={`${skillsImproved}/${skills.length}`}
          subtitle="vs v2.4.8 baseline"
          color="var(--prism-teal)"
        />
        <StatCard
          icon={'\u25CF'}
          label="Total Tokens"
          value={`${Math.round(totalTokens / 1000)}K`}
          subtitle="Across all eval runs"
          color="var(--prism-amber)"
        />
      </div>

      {/* Two-column: Skill Table + Live Feed */}
      <div style={{ display: 'flex', gap: 16 }}>
        <div style={{ flex: 2, minWidth: 0 }}>
          <SkillPerformanceTable />
        </div>
        <div style={{ flex: 1, minWidth: 280 }}>
          <LiveFeed />
        </div>
      </div>

      {/* Version Progression */}
      <VersionProgression data={benchmark.history} />
    </div>
  );
}
