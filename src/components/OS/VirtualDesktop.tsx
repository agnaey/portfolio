import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import {
  User,
  Info,
  Cpu,
  FolderKanban,
  GraduationCap,
  Mail,
  Terminal as TerminalIcon,
  Monitor,
  LayoutGrid,
  Wifi,
} from 'lucide-react';
import { AppId, WindowState } from '../../types/os';
import { profileConfig } from '../../data/profile';
import { WindowFrame } from './WindowFrame';
import { ProfileApp } from '../Apps/ProfileApp';
import { AboutApp } from '../Apps/AboutApp';
import { SkillsApp } from '../Apps/SkillsApp';
import { ProjectsApp } from '../Apps/ProjectsApp';
import { EducationApp } from '../Apps/EducationApp';
import { ContactApp } from '../Apps/ContactApp';
import { TerminalApp } from '../Apps/TerminalApp';

interface VirtualDesktopProps {
  webglSupported: boolean;
  prefersReducedMotion: boolean;
  isMobile: boolean;
  onReturnToRoom: () => void;
  onOpenSimpleMode: () => void;
}

interface AppMeta {
  id: AppId;
  label: string;
  windowTitle: string;
  defaultSize: { width: number; height: number };
  defaultPos: { x: number; y: number };
}

const APP_CATALOG: AppMeta[] = [
  {
    id: 'profile',
    label: 'My Profile',
    windowTitle: 'My Profile — Agnaey Viswanath',
    defaultSize: { width: 720, height: 520 },
    defaultPos: { x: 140, y: 68 },
  },
  {
    id: 'about',
    label: 'About Me',
    windowTitle: 'About Me — Background & Focus',
    defaultSize: { width: 740, height: 540 },
    defaultPos: { x: 185, y: 84 },
  },
  {
    id: 'skills',
    label: 'My Skills',
    windowTitle: 'My Skills — 3D Tech Ecosystem',
    defaultSize: { width: 840, height: 580 },
    defaultPos: { x: 150, y: 64 },
  },
  {
    id: 'projects',
    label: 'My Projects',
    windowTitle: 'My Projects — Repository Explorer',
    defaultSize: { width: 860, height: 600 },
    defaultPos: { x: 170, y: 72 },
  },
  {
    id: 'education',
    label: 'Education',
    windowTitle: 'Education & Experience Timeline',
    defaultSize: { width: 700, height: 550 },
    defaultPos: { x: 210, y: 78 },
  },
  {
    id: 'contact',
    label: 'Contact',
    windowTitle: 'Contact — Direct Communication',
    defaultSize: { width: 780, height: 560 },
    defaultPos: { x: 195, y: 74 },
  },
  {
    id: 'terminal',
    label: 'Terminal',
    windowTitle: 'Terminal — agnaey-os@shell',
    defaultSize: { width: 700, height: 470 },
    defaultPos: { x: 230, y: 96 },
  },
];

function getAppIcon(id: AppId, className = 'h-4 w-4') {
  switch (id) {
    case 'profile':
      return <User className={className} />;
    case 'about':
      return <Info className={className} />;
    case 'skills':
      return <Cpu className={className} />;
    case 'projects':
      return <FolderKanban className={className} />;
    case 'education':
      return <GraduationCap className={className} />;
    case 'contact':
      return <Mail className={className} />;
    case 'terminal':
      return <TerminalIcon className={className} />;
  }
}

export function VirtualDesktop({
  webglSupported,
  prefersReducedMotion,
  isMobile,
  onReturnToRoom,
  onOpenSimpleMode,
}: VirtualDesktopProps) {
  const topZRef = useRef(20);
  const [activeId, setActiveId] = useState<AppId | null>('profile');
  const [activeMobileApp, setActiveMobileApp] = useState<AppId | null>(null);
  const [clock, setClock] = useState(() => new Date());

  const [windows, setWindows] = useState<Record<AppId, WindowState>>(() => {
    const initial = {} as Record<AppId, WindowState>;
    APP_CATALOG.forEach((app, idx) => {
      initial[app.id] = {
        id: app.id,
        title: app.windowTitle,
        isOpen: app.id === 'profile',
        isMinimized: false,
        isMaximized: false,
        zIndex: app.id === 'profile' ? 20 : 10 + idx,
        position: app.defaultPos,
        size: app.defaultSize,
      };
    });
    return initial;
  });

  useEffect(() => {
    const timer = window.setInterval(() => setClock(new Date()), 15000);
    return () => window.clearInterval(timer);
  }, []);

  const focusWindow = (id: AppId) => {
    topZRef.current += 1;
    const nextZ = topZRef.current;
    setWindows((curr) => ({
      ...curr,
      [id]: {
        ...curr[id],
        isMinimized: false,
        zIndex: nextZ,
      },
    }));
    setActiveId(id);
  };

  const openApp = (id: AppId) => {
    if (isMobile) {
      setActiveMobileApp(id);
    }
    topZRef.current += 1;
    const nextZ = topZRef.current;
    setWindows((curr) => {
      const nextState = { ...curr };
      // On mobile, minimize other open windows so the active app is clean & focused
      if (isMobile) {
        (Object.keys(nextState) as AppId[]).forEach((k) => {
          if (k !== id && nextState[k].isOpen) {
            nextState[k] = { ...nextState[k], isMinimized: true };
          }
        });
      }
      nextState[id] = {
        ...nextState[id],
        isOpen: true,
        isMinimized: false,
        zIndex: nextZ,
      };
      return nextState;
    });
    setActiveId(id);
  };

  const closeApp = (id: AppId) => {
    setWindows((curr) => ({
      ...curr,
      [id]: {
        ...curr[id],
        isOpen: false,
        isMinimized: false,
        isMaximized: false,
      },
    }));
    if (activeId === id) {
      setActiveId(null);
    }
  };

  const minimizeApp = (id: AppId) => {
    setWindows((curr) => ({
      ...curr,
      [id]: {
        ...curr[id],
        isMinimized: true,
      },
    }));
    if (activeId === id) {
      setActiveId(null);
    }
  };

  const toggleMaximizeApp = (id: AppId) => {
    setWindows((curr) => ({
      ...curr,
      [id]: {
        ...curr[id],
        isMaximized: !curr[id].isMaximized,
      },
    }));
    focusWindow(id);
  };

  const moveApp = (id: AppId, x: number, y: number) => {
    setWindows((curr) => ({
      ...curr,
      [id]: {
        ...curr[id],
        position: { x, y },
      },
    }));
  };

  const handleDockClick = (id: AppId) => {
    const win = windows[id];
    if (!win.isOpen) {
      openApp(id);
      return;
    }
    if (win.isMinimized) {
      focusWindow(id);
      return;
    }
    if (activeId === id) {
      minimizeApp(id);
    } else {
      focusWindow(id);
    }
  };

  const openWindowsList = useMemo(
    () => APP_CATALOG.filter((app) => windows[app.id].isOpen),
    [windows]
  );

  const formattedTime = clock.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
  const formattedDate = clock.toLocaleDateString([], {
    month: 'short',
    day: 'numeric',
  });

  const renderAppContent = (id: AppId) => {
    switch (id) {
      case 'profile':
        return <ProfileApp onOpenApp={openApp} />;
      case 'about':
        return <AboutApp />;
      case 'skills':
        return (
          <SkillsApp
            webglSupported={webglSupported}
            prefersReducedMotion={prefersReducedMotion}
          />
        );
      case 'projects':
        return <ProjectsApp />;
      case 'education':
        return <EducationApp />;
      case 'contact':
        return <ContactApp />;
      case 'terminal':
        return <TerminalApp onOpenApp={openApp} />;
    }
  };

  if (isMobile) {
    const activeAppMeta = activeMobileApp
      ? APP_CATALOG.find((app) => app.id === activeMobileApp)
      : null;
    const pinnedMobileApps: AppId[] = ['profile', 'projects', 'terminal', 'contact'];

    return (
      <div className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-gradient-to-b from-[#070d1b] via-[#050914] to-[#03050a] text-slate-100">
        {/* Ambient wallpaper glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-cyan-500/15 blur-3xl"
        />

        {/* Mobile Phone Status Bar */}
        <header className="relative z-30 flex h-11 shrink-0 items-center justify-between border-b border-white/10 bg-slate-950/75 px-3.5 backdrop-blur-xl">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-semibold text-white">{formattedTime}</span>
            <span className="font-mono text-[10px] tracking-wider text-cyan-300/80">AGNAEY_OS</span>
          </div>

          <div
            aria-hidden="true"
            className="h-4 w-20 rounded-full border border-white/10 bg-black/90"
          />

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onReturnToRoom}
              className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-medium text-slate-200 active:bg-white/10"
            >
              3D
            </button>
            <button
              type="button"
              onClick={onOpenSimpleMode}
              className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-medium text-slate-200 active:bg-white/10"
            >
              Simple
            </button>
            <span className="rounded border border-emerald-400/50 bg-emerald-500/10 px-1 py-0.5 font-mono text-[9px] font-semibold text-emerald-300">
              5G
            </span>
          </div>
        </header>

        {/* Main Phone Screen */}
        <main className="relative z-10 flex min-h-0 flex-1 flex-col overflow-hidden">
          {activeMobileApp && activeAppMeta ? (
            <div className="flex min-h-0 flex-1 flex-col bg-slate-950/70 backdrop-blur-xl">
              {/* Mobile App Header */}
              <div className="flex shrink-0 items-center justify-between border-b border-white/10 bg-slate-900/80 px-3.5 py-2.5">
                <button
                  type="button"
                  onClick={() => setActiveMobileApp(null)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-cyan-300 active:bg-white/10"
                >
                  <span aria-hidden="true">←</span>
                  <span>Home</span>
                </button>
                <div className="flex items-center gap-2 text-xs font-semibold text-white">
                  {getAppIcon(activeMobileApp, 'h-4 w-4')}
                  <span>{activeAppMeta.label}</span>
                </div>
                <span className="w-12" aria-hidden="true" />
              </div>

              {/* Scrollable App Content */}
              <div className="os-scroll min-h-0 flex-1 overflow-y-auto px-3.5 py-4">
                {renderAppContent(activeMobileApp)}
              </div>
            </div>
          ) : (
            <div className="os-scroll flex h-full flex-col justify-between overflow-y-auto px-4 pt-4 pb-3">
              <div className="space-y-5">
                {/* Identity / Quick-Action Widget */}
                <section className="rounded-3xl border border-white/15 bg-slate-900/70 p-4 shadow-xl backdrop-blur-xl">
                  <div className="flex items-center gap-3.5">
                    <img
                      src={profileConfig.portraitImage}
                      alt={profileConfig.name}
                      className="h-14 w-14 shrink-0 rounded-2xl border border-cyan-400/40 object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-white">{profileConfig.name}</p>
                      <p className="truncate text-xs font-medium text-cyan-300">
                        {profileConfig.shortRole}
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] text-slate-400">
                        {formattedDate} • Mobile OS
                      </p>
                    </div>
                  </div>
                  <div className="mt-3.5 grid grid-cols-2 gap-2">
                    <a
                      href={profileConfig.resumeUrl}
                      download
                      className="flex items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/15 px-3 py-2 text-xs font-semibold text-cyan-200 active:bg-cyan-500/25"
                    >
                      Download CV
                    </a>
                    <button
                      type="button"
                      onClick={() => openApp('terminal')}
                      className="flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-200 active:bg-white/10"
                    >
                      Open Terminal
                    </button>
                  </div>
                </section>

                {/* App Icon Grid */}
                <section aria-label="Phone applications">
                  <div className="grid grid-cols-4 gap-x-3 gap-y-5">
                    {APP_CATALOG.map((app) => (
                      <button
                        key={app.id}
                        type="button"
                        onClick={() => openApp(app.id)}
                        className="flex flex-col items-center gap-1.5 text-center focus:outline-none"
                      >
                        <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.08] shadow-lg backdrop-blur-md transition-transform active:scale-95">
                          {getAppIcon(app.id, 'h-6 w-6')}
                        </span>
                        <span className="line-clamp-1 text-[11px] font-medium text-slate-200">
                          {app.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </section>
              </div>

              {/* Pinned Mobile Dock */}
              <nav
                aria-label="Phone dock"
                className="mx-auto mt-5 flex w-full max-w-sm items-center justify-around rounded-3xl border border-white/15 bg-slate-900/80 px-3 py-2.5 shadow-2xl backdrop-blur-2xl"
              >
                {pinnedMobileApps.map((id) => {
                  const app = APP_CATALOG.find((item) => item.id === id);
                  if (!app) return null;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => openApp(id)}
                      aria-label={app.label}
                      className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.07] transition-transform active:scale-95"
                    >
                      {getAppIcon(id, 'h-5 w-5')}
                    </button>
                  );
                })}
              </nav>
            </div>
          )}
        </main>

        {/* Bottom Home Gesture Bar */}
        <footer className="relative z-30 flex shrink-0 items-center justify-center border-t border-white/5 bg-slate-950/80 py-2">
          <button
            type="button"
            onClick={() => setActiveMobileApp(null)}
            aria-label="Return to phone home screen"
            className="h-1.5 w-28 rounded-full bg-white/35 transition-colors active:bg-cyan-400"
          />
        </footer>
      </div>
    );
  }

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#05070c] desktop-grid">
      {/* Top OS Status Bar */}
      <header className="fixed inset-x-0 top-0 z-50 flex h-10 items-center justify-between border-b border-white/10 bg-slate-950/80 px-3.5 backdrop-blur-xl sm:px-5">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#38bdf8]" />
            <span className="font-mono text-xs font-semibold tracking-wider text-white">
              AGNAEY_OS
            </span>
          </div>
          <span className="hidden font-mono text-[11px] text-slate-400 sm:inline">
            // {profileConfig.name}
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onReturnToRoom}
            className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-slate-900/70 px-2.5 py-1 font-mono text-[11px] text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
          >
            <Monitor className="h-3 w-3 text-cyan-400" />
            <span className="hidden sm:inline">3D Room</span>
          </button>

          <button
            type="button"
            onClick={onOpenSimpleMode}
            className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-slate-900/70 px-2.5 py-1 font-mono text-[11px] text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
          >
            <LayoutGrid className="h-3 w-3 text-cyan-400" />
            <span className="hidden sm:inline">Simple View</span>
          </button>

          <div className="flex items-center gap-2 border-l border-white/10 pl-2.5 font-mono text-[11px] text-slate-300">
            <Wifi className="hidden h-3.5 w-3.5 text-emerald-400 sm:block" />
            <span>{formattedDate}</span>
            <span className="text-white">{formattedTime}</span>
          </div>
        </div>
      </header>

      {/* Desktop Icons Grid */}
      <main className="relative h-full w-full pt-14 pb-20">
        <div className="grid w-fit select-none grid-cols-2 gap-2.5 p-4 sm:grid-flow-col sm:grid-rows-4 sm:gap-3 sm:p-5">
          {APP_CATALOG.map((app) => {
            const isOpen = windows[app.id].isOpen;
            return (
              <button
                key={app.id}
                type="button"
                onClick={() => openApp(app.id)}
                className={`group flex w-24 flex-col items-center gap-1.5 rounded-xl border p-2.5 text-center transition ${
                  isOpen
                    ? 'border-cyan-400/35 bg-cyan-500/10'
                    : 'border-transparent bg-slate-950/25 hover:border-white/15 hover:bg-slate-900/55'
                }`}
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-slate-900/80 text-cyan-300 shadow-inner transition group-hover:scale-105 group-hover:border-cyan-400/50">
                  {getAppIcon(app.id, 'h-5 w-5')}
                </div>
                <span className="font-mono text-[11px] font-medium leading-tight text-slate-200">
                  {app.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Open Application Windows */}
        <AnimatePresence>
          {APP_CATALOG.map((app) => (
            <WindowFrame
              key={app.id}
              win={windows[app.id]}
              isActive={activeId === app.id}
              isMobile={isMobile}
              prefersReducedMotion={prefersReducedMotion}
              icon={getAppIcon(app.id, 'h-3.5 w-3.5')}
              onFocus={() => focusWindow(app.id)}
              onClose={() => closeApp(app.id)}
              onMinimize={() => minimizeApp(app.id)}
              onToggleMaximize={() => toggleMaximizeApp(app.id)}
              onMove={(x, y) => moveApp(app.id, x, y)}
            >
              {renderAppContent(app.id)}
            </WindowFrame>
          ))}
        </AnimatePresence>
      </main>

      {/* Bottom Taskbar / Dock */}
      <nav
        aria-label="Desktop Dock"
        className="fixed inset-x-0 bottom-3 z-50 flex justify-center px-3"
      >
        <div className="flex max-w-full items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden rounded-2xl border border-white/15 bg-slate-950/85 p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.75)] backdrop-blur-xl">
          {APP_CATALOG.map((app) => {
            const win = windows[app.id];
            const isActive = activeId === app.id && win.isOpen && !win.isMinimized;
            return (
              <button
                key={app.id}
                type="button"
                onClick={() => handleDockClick(app.id)}
                title={app.label}
                aria-label={app.label}
                className={`relative flex h-10 shrink-0 items-center gap-2 rounded-xl px-3 font-mono text-xs transition ${
                  isActive
                    ? 'border border-cyan-400/50 bg-cyan-500/20 text-white'
                    : win.isOpen
                    ? 'border border-white/10 bg-slate-900/80 text-slate-200 hover:border-cyan-400/35'
                    : 'border border-transparent text-slate-400 hover:bg-white/5 hover:text-slate-100'
                }`}
              >
                <span className={isActive ? 'text-cyan-300' : ''}>
                  {getAppIcon(app.id, 'h-4 w-4')}
                </span>
                <span className="hidden lg:inline">{app.label}</span>
                {win.isOpen && (
                  <span
                    className={`absolute bottom-1 left-1/2 h-1 w-3 -translate-x-1/2 rounded-full ${
                      win.isMinimized ? 'bg-slate-400' : 'bg-cyan-400'
                    }`}
                  />
                )}
              </button>
            );
          })}

          {openWindowsList.length > 0 && (
            <span className="hidden border-l border-white/10 pl-2.5 pr-1 font-mono text-[10px] text-slate-400 lg:inline">
              {openWindowsList.length} open
            </span>
          )}
        </div>
      </nav>
    </div>
  );
}
