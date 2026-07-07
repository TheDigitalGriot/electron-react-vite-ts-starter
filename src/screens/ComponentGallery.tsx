import { SpectralBar } from '../components/shared/SpectralBar';
import { Badge } from '../components/shared/Badge';
import { StatCard } from '../components/shared/StatCard';
import { DeltaIndicator } from '../components/shared/DeltaIndicator';
import { PassRateRing } from '../components/shared/PassRateRing';
import { ExpectationRow } from '../components/shared/ExpectationRow';
import { SurfaceCard } from '../components/shared/SurfaceCard';

export function ComponentGallery() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8 }}>Component Gallery</h2>
        <SpectralBar maxWidth={320} />
      </div>

      {/* Badges */}
      <SurfaceCard title="Badges">
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <Badge label="CAP" color="#4A9EFF" />
          <Badge label="PREF" color="#FBB040" />
          <Badge label="WIN" color="#4ADE80" />
          <Badge label="LOSE" color="#EF4444" />
          <Badge label="EVAL" color="#2DD4BF" />
          <Badge label="TOOL" color="#4A9EFF" />
          <Badge label="SPAWN" color="#4A9EFF" />
          <Badge label="BENCH" color="#FBB040" />
          <Badge label="COMPARE" color="#4ADE80" />
          <Badge label="GRADE" color="#2DD4BF" />
        </div>
      </SurfaceCard>

      {/* Stat Cards */}
      <div>
        <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 12, color: 'var(--prism-text-dim)' }}>Stat Cards</h3>
        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
          <StatCard icon="\u25C9" label="Avg Pass Rate" value="84.7%" subtitle="\u25B2 12% vs v2.4.8" color="var(--prism-green)" />
          <StatCard icon="\u25A1" label="Total Evals" value="55" subtitle="13 skills covered" color="var(--prism-blue)" />
          <StatCard icon="\u25B3" label="Skills Improved" value="10/13" subtitle="vs v2.4.8 baseline" color="var(--prism-teal)" />
          <StatCard icon="\u25CF" label="Total Tokens" value="742K" subtitle="Across all eval runs" color="var(--prism-amber)" />
        </div>
      </div>

      {/* Delta Indicators */}
      <SurfaceCard title="Delta Indicators">
        <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
          <span style={{ color: 'var(--prism-text-dim)', fontSize: 12 }}>+20%:</span> <DeltaIndicator delta={0.20} />
          <span style={{ color: 'var(--prism-text-dim)', fontSize: 12 }}>-3%:</span> <DeltaIndicator delta={-0.03} />
          <span style={{ color: 'var(--prism-text-dim)', fontSize: 12 }}>0%:</span> <DeltaIndicator delta={0} />
          <span style={{ color: 'var(--prism-text-dim)', fontSize: 12 }}>lower-is-better -5%:</span> <DeltaIndicator delta={-0.05} lowerIsBetter />
        </div>
      </SurfaceCard>

      {/* Pass Rate Rings */}
      <SurfaceCard title="Pass Rate Rings">
        <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
          <div style={{ textAlign: 'center' }}>
            <PassRateRing rate={0.95} size={56} />
            <div style={{ fontSize: 10, color: 'var(--prism-text-muted)', marginTop: 4 }}>56px</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <PassRateRing rate={0.85} size={48} />
            <div style={{ fontSize: 10, color: 'var(--prism-text-muted)', marginTop: 4 }}>48px</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <PassRateRing rate={0.72} size={36} />
            <div style={{ fontSize: 10, color: 'var(--prism-text-muted)', marginTop: 4 }}>36px amber</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <PassRateRing rate={0.45} size={36} />
            <div style={{ fontSize: 10, color: 'var(--prism-text-muted)', marginTop: 4 }}>36px red</div>
          </div>
        </div>
      </SurfaceCard>

      {/* Expectations */}
      <SurfaceCard title="Expectations (3/4 passed)">
        <ExpectationRow text="Covers all auth-related files" passed={true} evidence="Found 12/12 auth files" />
        <ExpectationRow text="Includes file:line references" passed={true} evidence="43 file:line refs in output" />
        <ExpectationRow text="No improvement suggestions (documentarian)" passed={false} evidence="Line 47: 'Consider refactoring...'" />
        <ExpectationRow text="Follows YYYY-MM-DD-topic.md naming" passed={true} evidence="2026-03-06-auth-module.md" />
      </SurfaceCard>

      {/* Surface Card with accent */}
      <SurfaceCard title="Surface Card with Accent" accentColor="var(--prism-gradient)" headerRight={<Badge label="v2.4.9" color="#4ADE80" />}>
        <p style={{ color: 'var(--prism-text-dim)', fontSize: 13 }}>
          This card has a spectral gradient accent stripe and a header-right badge.
        </p>
      </SurfaceCard>
    </div>
  );
}
