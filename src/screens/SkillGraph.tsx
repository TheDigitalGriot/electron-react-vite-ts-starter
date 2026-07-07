import { useState } from 'react';
import { SpectralBar } from '../components/shared/SpectralBar';
import { GraphCanvas } from '../components/graph/GraphCanvas';
import { GraphLegend } from '../components/graph/GraphLegend';
import { NodeDetailPanel } from '../components/graph/NodeDetailPanel';
import { useData } from '../context/DataContext';
import type { Skill } from '../types';

export function SkillGraph() {
  const { skills: SKILLS_DATA } = useData();
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);

  const selectedColor = selectedSkill
    ? selectedSkill.type === 'capability'
      ? '#4A9EFF'
      : selectedSkill.name === 'prism'
        ? '#2DD4BF'
        : '#FBB040'
    : '#4A9EFF';

  return (
    <div style={{ display: 'flex', height: '100%', overflow: 'hidden' }}>
      <div style={{ flex: 1, overflow: 'auto', padding: 20 }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: 'var(--prism-text)', margin: '0 0 4px' }}>
          Skill Graph
        </h2>
        <div style={{ fontSize: 12, color: 'var(--prism-text-dim)', marginBottom: 12 }}>
          Ecosystem topology — {SKILLS_DATA.length} skills with dependency edges
        </div>
        <SpectralBar maxWidth={200} style={{ marginBottom: 16 }} />
        <GraphLegend skills={SKILLS_DATA} />
        <GraphCanvas
          skills={SKILLS_DATA}
          selectedSkill={selectedSkill}
          onSelectSkill={setSelectedSkill}
        />
      </div>
      <NodeDetailPanel skill={selectedSkill} color={selectedColor} />
    </div>
  );
}
