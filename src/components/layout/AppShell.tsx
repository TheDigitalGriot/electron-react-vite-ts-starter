import type { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { SkeletonScreen } from '../shared/Skeleton';
import { useData } from '../../context/DataContext';

export function AppShell({ children }: { children: ReactNode }) {
  const { loading } = useData();

  return (
    <div style={{ display: 'flex', width: '100%', height: '100%' }}>
      <Sidebar />
      <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0 }}>
        <TopBar />
        <main style={{ flex: 1, overflow: 'auto', padding: 24 }}>
          {loading ? <SkeletonScreen /> : children}
        </main>
      </div>
    </div>
  );
}
