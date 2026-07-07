import { SpectralBar } from '../components/shared/SpectralBar';
import { VersionCard } from '../components/benchmarks/VersionCard';
import { MetricComparison } from '../components/benchmarks/MetricComparison';
import { OutgrowthWarning } from '../components/benchmarks/OutgrowthWarning';
import { SkillBreakdown } from '../components/benchmarks/SkillBreakdown';
import { useData } from '../context/DataContext';

const OUTGROWTH_GAPS = [
  { skill: 'prism-research', gap: 24 },
  { skill: 'prism-spectrum', gap: 53 },
  { skill: 'prism-plan', gap: 58 },
];

export function Benchmarks() {
  const { benchmark, skills } = useData();
  const { current, baseline, withoutSkill } = benchmark;

  return (
    <div style={{ padding: 28, overflow: 'auto', height: '100%' }}>
      <h2 style={{ fontSize: 18, fontWeight: 700, color: 'var(--prism-text)', margin: '0 0 4px' }}>
        Benchmark Comparator
      </h2>
      <div style={{ fontSize: 12, color: 'var(--prism-text-dim)', marginBottom: 12 }}>
        {current.version} vs {baseline.version} — comprehensive comparison
      </div>
      <SpectralBar maxWidth={280} style={{ marginBottom: 24 }} />

      {/* Version Cards */}
      <div style={{ display: 'flex', gap: 14, marginBottom: 24, flexWrap: 'wrap' }}>
        <VersionCard data={current} label="CURRENT" color="var(--prism-green)" isCurrent />
        <VersionCard data={baseline} label="BASELINE" color="var(--prism-amber)" />
        <VersionCard data={withoutSkill} label="NO SKILL" color="var(--prism-text-muted)" />
      </div>

      {/* Metric Comparison */}
      <MetricComparison
        currentVersion={current.version}
        baselineVersion={baseline.version}
        currentPassRate={current.passRate}
        baselinePassRate={baseline.passRate}
        currentTokens={current.meanTokens}
        baselineTokens={baseline.meanTokens}
        currentTime={current.meanTime}
        baselineTime={baseline.meanTime}
      />

      {/* Model Outgrowth Warning */}
      <OutgrowthWarning
        withoutSkillRate={withoutSkill.passRate}
        withSkillRate={current.passRate}
        perSkillGaps={OUTGROWTH_GAPS}
      />

      {/* Per-Skill Breakdown */}
      <SkillBreakdown skills={skills} />
    </div>
  );
}
