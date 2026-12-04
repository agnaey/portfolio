import { Briefcase, GraduationCap, Calendar } from 'lucide-react';
import { educationData } from '../../data/education';

export function EducationApp() {
  return (
    <div className="space-y-5">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300">
          Timeline // Experience & Education
        </p>
        <h2 className="mt-1 font-display text-xl font-bold text-white">
          Academic & Professional Journey
        </h2>
      </div>

      <div className="relative space-y-4 pl-6 before:absolute before:bottom-2 before:left-2.5 before:top-2 before:w-px before:bg-gradient-to-b before:from-cyan-400/60 before:via-violet-400/40 before:to-transparent">
        {educationData.map((item) => {
          const isExp = item.kind === 'experience';
          return (
            <article
              key={item.id}
              className="relative rounded-2xl border border-white/10 bg-slate-900/55 p-4 transition hover:border-cyan-400/35"
            >
              {/* Timeline dot */}
              <span
                className={`absolute -left-[22px] top-5 flex h-4 w-4 items-center justify-center rounded-full border ${
                  isExp
                    ? 'border-cyan-300 bg-cyan-500/30 shadow-[0_0_12px_rgba(56,189,248,0.5)]'
                    : 'border-violet-300 bg-violet-500/30 shadow-[0_0_12px_rgba(139,92,246,0.4)]'
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
              </span>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                    isExp
                      ? 'border-cyan-400/30 bg-cyan-500/10 text-cyan-300'
                      : 'border-violet-400/30 bg-violet-500/10 text-violet-300'
                  }`}
                >
                  {isExp ? (
                    <Briefcase className="h-3 w-3" />
                  ) : (
                    <GraduationCap className="h-3 w-3" />
                  )}
                  {isExp ? 'Experience' : 'Education'}
                </span>

                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                  <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                  {item.period}
                </span>
              </div>

              <h3 className="mt-2.5 font-display text-base font-semibold text-white">
                {item.program}
              </h3>
              <p className="text-xs font-medium text-cyan-300/90">
                {item.institution}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                {item.focus}
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
