import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Monitor, ArrowRight, SkipForward, LayoutGrid, Loader2 } from 'lucide-react';
import { profileConfig } from '../../data/profile';
import { SceneErrorBoundary } from '../ErrorBoundary/SceneErrorBoundary';

const WorkstationScene = lazy(() =>
  import('../../scenes/WorkstationScene').then((m) => ({
    default: m.WorkstationScene,
  }))
);

interface OpeningWorkspaceProps {
  webglSupported: boolean;
  prefersReducedMotion: boolean;
  isMobile: boolean;
  onEnterDesktop: () => void;
  onOpenSimpleMode: () => void;
}

export function OpeningWorkspace({
  webglSupported,
  prefersReducedMotion,
  isMobile,
  onEnterDesktop,
  onOpenSimpleMode,
}: OpeningWorkspaceProps) {
  const [entering, setEntering] = useState(false);
  const [sceneReady, setSceneReady] = useState(!webglSupported);
  const enterTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (enterTimerRef.current !== null) {
        window.clearTimeout(enterTimerRef.current);
      }
    };
  }, []);

  const handleEnter = () => {
    if (entering) return;
    if (prefersReducedMotion || !webglSupported) {
      onEnterDesktop();
      return;
    }
    setEntering(true);
    enterTimerRef.current = window.setTimeout(() => {
      enterTimerRef.current = null;
      onEnterDesktop();
    }, 950);
  };

  const fallbackBackdrop = (
    <div className="absolute inset-0 desktop-grid flex items-center justify-center p-6">
      <div className="w-full max-w-2xl rounded-2xl border border-cyan-400/25 bg-slate-950/80 p-8 text-center shadow-[0_0_60px_rgba(56,189,248,0.12)] backdrop-blur-xl">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
          <Monitor className="h-7 w-7" />
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-300/80">
          Virtual Workstation Ready
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {profileConfig.name}
        </h1>
        <p className="mt-2 font-mono text-sm text-cyan-300">{profileConfig.roleLine}</p>
      </div>
    </div>
  );

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#05070c]">
      {/* 3D Workstation Canvas */}
      <div
        className={`absolute inset-0 transition-all duration-500 ${
          entering ? 'delay-300 scale-110 opacity-0' : 'scale-100 opacity-100'
        }`}
      >
        {webglSupported ? (
          <SceneErrorBoundary fallback={fallbackBackdrop}>
            <Suspense fallback={null}>
              <WorkstationScene
                entering={entering}
                prefersReducedMotion={prefersReducedMotion}
                isMobile={isMobile}
                onReady={() => setSceneReady(true)}
              />
            </Suspense>
          </SceneErrorBoundary>
        ) : (
          fallbackBackdrop
        )}
      </div>

      {/* Loading Indicator for 3D Assets */}
      {!sceneReady && webglSupported && (
        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-[#05070c]/80 backdrop-blur-sm">
          <div className="flex items-center gap-3 rounded-full border border-cyan-400/30 bg-slate-900/80 px-5 py-2.5 text-sm text-cyan-200">
            <Loader2 className="h-4 w-4 animate-spin text-cyan-400" />
            <span className="font-mono text-xs tracking-wider">
              INITIALIZING 3D WORKSTATION...
            </span>
          </div>
        </div>
      )}

      {/* Top Bar */}
      <header className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between px-5 py-4 sm:px-8">
        <div className="pointer-events-auto flex items-center gap-2.5 rounded-full border border-white/10 bg-slate-950/60 px-3.5 py-1.5 backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
          <span className="font-mono text-[11px] tracking-wider text-slate-300">
            {isMobile ? 'AGNAEY_OS // MOBILE' : 'AGNAEY_OS // WORKSTATION'}
          </span>
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSimpleMode}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-slate-950/65 px-3.5 py-1.5 text-xs font-medium text-slate-300 backdrop-blur-md transition hover:border-cyan-400/40 hover:text-white"
          >
            <LayoutGrid className="h-3.5 w-3.5 text-cyan-400" />
            <span>Simplified View</span>
          </button>
          <button
            type="button"
            onClick={onEnterDesktop}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-slate-950/65 px-3.5 py-1.5 text-xs font-medium text-slate-300 backdrop-blur-md transition hover:border-cyan-400/40 hover:text-white"
          >
            <SkipForward className="h-3.5 w-3.5 text-cyan-400" />
            <span>Skip Intro</span>
          </button>
        </div>
      </header>

      {/* Bottom Interactive Prompt */}
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-8 z-10 flex flex-col items-center px-4 text-center transition-all duration-500 ${
          entering ? 'translate-y-4 opacity-0' : 'translate-y-0 opacity-100'
        }`}
      >
        <div className="pointer-events-auto flex flex-col items-center rounded-2xl border border-white/10 bg-slate-950/70 px-6 py-5 shadow-[0_12px_50px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:px-9">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-cyan-300/85">
            {profileConfig.name}
          </p>
          <p className="mt-1 text-sm text-slate-300">{profileConfig.roleLine}</p>

          <button
            type="button"
            onClick={handleEnter}
            className="mt-4 inline-flex items-center gap-2.5 rounded-xl border border-cyan-400/50 bg-gradient-to-r from-cyan-500/20 via-sky-500/20 to-violet-500/20 px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-[0_0_25px_rgba(56,189,248,0.22)] transition hover:border-cyan-300 hover:bg-cyan-500/30 hover:shadow-[0_0_32px_rgba(56,189,248,0.38)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
          >
            <span>[ ENTER MY WORKSPACE ]</span>
            <ArrowRight className="h-4 w-4 text-cyan-300" />
          </button>
        </div>
      </div>
    </div>
  );
}
