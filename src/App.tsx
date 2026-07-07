import { useEffect, useState } from 'react';
import { NavigationProvider, useNavigation } from './context/NavigationContext';
import { DataProvider } from './context/DataContext';
import { AppShell } from './components/layout/AppShell';
import { MissionControl } from './screens/MissionControl';
import { EvalExplorer } from './screens/EvalExplorer';
import { AgentTraces } from './screens/AgentTraces';
import { Benchmarks } from './screens/Benchmarks';
import { SkillGraph } from './screens/SkillGraph';
import type { ScreenId } from './types';

function getScreen(id: ScreenId) {
  switch (id) {
    case 'mission-control': return <MissionControl />;
    case 'eval-explorer': return <EvalExplorer />;
    case 'agent-traces': return <AgentTraces />;
    case 'benchmarks': return <Benchmarks />;
    case 'skill-graph': return <SkillGraph />;
  }
}

function ScreenRouter() {
  const { activeScreen } = useNavigation();
  const [visible, setVisible] = useState(true);
  const [rendered, setRendered] = useState(activeScreen);

  useEffect(() => {
    if (activeScreen !== rendered) {
      setVisible(false);
      const id = setTimeout(() => {
        setRendered(activeScreen);
        setVisible(true);
      }, 100);
      return () => clearTimeout(id);
    }
  }, [activeScreen, rendered]);

  return (
    <div
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(4px)',
        transition: 'opacity 150ms ease, transform 150ms ease',
      }}
    >
      {getScreen(rendered)}
    </div>
  );
}

export default function App() {
  return (
    <NavigationProvider>
      <DataProvider>
        <AppShell>
          <ScreenRouter />
        </AppShell>
      </DataProvider>
    </NavigationProvider>
  );
}
