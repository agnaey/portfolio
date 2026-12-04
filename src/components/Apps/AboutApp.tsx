import { Server, Database, Layout, Sparkles } from 'lucide-react';
import { profileConfig } from '../../data/profile';

export function AboutApp() {
  const pillarIcons = [Server, Database, Layout];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-white/10 bg-slate-900/55 p-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300">
          About Me
        </p>
        <h2 className="mt-1.5 font-display text-xl font-bold text-white sm:text-2xl">
          {profileConfig.about.headline}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          {profileConfig.about.summary}
        </p>
      </div>

      {/* Development Interests */}
      <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-5">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-200">
          <Sparkles className="h-4 w-4 text-cyan-400" />
          <span>Development Focus & Interests</span>
        </div>
        <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {profileConfig.about.interests.map((interest) => (
            <li
              key={interest}
              className="flex items-center gap-2.5 rounded-xl border border-white/8 bg-slate-950/60 px-3.5 py-2.5 text-xs text-slate-200"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
              <span>{interest}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Engineering Pillars */}
      <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
        {profileConfig.about.pillars.map((pillar, idx) => {
          const Icon = pillarIcons[idx % pillarIcons.length];
          return (
            <div
              key={pillar.title}
              className="rounded-2xl border border-white/10 bg-slate-900/50 p-4"
            >
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-500/10 text-cyan-300">
                <Icon className="h-4 w-4" />
              </div>
              <h3 className="font-display text-sm font-semibold text-white">
                {pillar.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                {pillar.detail}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
