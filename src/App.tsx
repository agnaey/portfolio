import { useState } from 'react';
import { useCapabilities } from './hooks/useCapabilities';
import { OpeningWorkspace } from './components/Intro/OpeningWorkspace';
import { VirtualDesktop } from './components/OS/VirtualDesktop';
import { SimplifiedPortfolio } from './components/Simple/SimplifiedPortfolio';

type ViewMode = 'intro' | 'desktop' | 'simple';

export function App() {
  const { webglSupported, prefersReducedMotion, isMobile } = useCapabilities();
  const [mode, setMode] = useState<ViewMode>('intro');

  if (mode === 'simple') {
    return (
      <SimplifiedPortfolio
        webglSupported={webglSupported}
        prefersReducedMotion={prefersReducedMotion}
        onEnterDesktop={() => setMode('desktop')}
        onReturnToRoom={() => setMode('intro')}
      />
    );
  }

  if (mode === 'desktop') {
    return (
      <VirtualDesktop
        webglSupported={webglSupported}
        prefersReducedMotion={prefersReducedMotion}
        isMobile={isMobile}
        onReturnToRoom={() => setMode('intro')}
        onOpenSimpleMode={() => setMode('simple')}
      />
    );
  }

  return (
    <OpeningWorkspace
      webglSupported={webglSupported}
      prefersReducedMotion={prefersReducedMotion}
      isMobile={isMobile}
      onEnterDesktop={() => setMode('desktop')}
      onOpenSimpleMode={() => setMode('simple')}
    />
  );
}

export default App;
