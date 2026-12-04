import { Monitor, ArrowLeft } from 'lucide-react';
import { profileConfig } from '../../data/profile';
import { ProfileApp } from '../Apps/ProfileApp';
import { AboutApp } from '../Apps/AboutApp';
import { SkillsApp } from '../Apps/SkillsApp';
import { ProjectsApp } from '../Apps/ProjectsApp';
import { EducationApp } from '../Apps/EducationApp';
import { ContactApp } from '../Apps/ContactApp';

interface SimplifiedPortfolioProps {
  webglSupported: boolean;
  prefersReducedMotion: boolean;
  onEnterDesktop: () => void;
  onReturnToRoom: () => void;
}

export function SimplifiedPortfolio({
  webglSupported,
  prefersReducedMotion,
  onEnterDesktop,
  onReturnToRoom,
}: SimplifiedPortfolioProps) {
  return (
    <div className="min-h-screen bg-[#05070c] text-slate-100 desktop-grid">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div>
            <p className="font-display text-sm font-bold tracking-wide text-white sm:text-base">
              {profileConfig.name}
            </p>
            <p className="font-mono text-[11px] text-cyan-300">
              {profileConfig.roleLine}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onReturnToRoom}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-slate-900/70 px-3 py-1.5 font-mono text-xs text-slate-200 transition hover:border-cyan-400/40"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-cyan-400" />
              <span className="hidden sm:inline">3D Intro</span>
            </button>
            <button
              type="button"
              onClick={onEnterDesktop}
              className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/45 bg-cyan-500/15 px-3 py-1.5 font-mono text-xs font-medium text-cyan-200 transition hover:bg-cyan-500/25"
            >
              <Monitor className="h-3.5 w-3.5" />
              <span>Virtual Desktop</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-10 px-4 py-8 sm:px-6">
        <section className="rounded-2xl border border-white/10 os-glass p-5 sm:p-7">
          <ProfileApp />
        </section>

        <section className="rounded-2xl border border-white/10 os-glass p-5 sm:p-7">
          <AboutApp />
        </section>

        <section className="rounded-2xl border border-white/10 os-glass p-5 sm:p-7">
          <SkillsApp
            webglSupported={webglSupported}
            prefersReducedMotion={prefersReducedMotion}
          />
        </section>

        <section className="rounded-2xl border border-white/10 os-glass p-5 sm:p-7">
          <ProjectsApp />
        </section>

        <section className="rounded-2xl border border-white/10 os-glass p-5 sm:p-7">
          <EducationApp />
        </section>

        <section className="rounded-2xl border border-white/10 os-glass p-5 sm:p-7">
          <ContactApp />
        </section>
      </main>
    </div>
  );
}
