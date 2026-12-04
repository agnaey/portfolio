import {
  MapPin,
  Mail,
  Phone,
  Github,
  Linkedin,
  FileText,
  ExternalLink,
} from 'lucide-react';
import { profileConfig } from '../../data/profile';
import { AppId } from '../../types/os';

interface ProfileAppProps {
  onOpenApp?: (id: AppId) => void;
}

export function ProfileApp({ onOpenApp }: ProfileAppProps) {
  const github = profileConfig.socials.find((s) => s.id === 'github');
  const linkedin = profileConfig.socials.find((s) => s.id === 'linkedin');

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <div className="flex flex-col items-start gap-5 rounded-2xl border border-white/10 bg-slate-900/55 p-5 sm:flex-row sm:items-center">
        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-cyan-400/40 bg-slate-800 shadow-[0_0_24px_rgba(56,189,248,0.18)] sm:h-28 sm:w-28">
          <img
            src={profileConfig.portraitImage}
            alt={profileConfig.name}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="min-w-0 flex-1 space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            ACTIVE DEVELOPER PROFILE
          </div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-white">
            {profileConfig.name}
          </h2>
          <p className="font-mono text-xs text-cyan-300 sm:text-sm">
            {profileConfig.roleLine}
          </p>
          <p className="text-sm leading-relaxed text-slate-300">
            {profileConfig.introduction}
          </p>
        </div>
      </div>

      {/* Quick Metadata */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-slate-900/40 p-3.5">
          <MapPin className="h-4 w-4 shrink-0 text-cyan-400" />
          <div className="min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Location
            </p>
            <p className="truncate text-xs font-medium text-slate-100">
              {profileConfig.location}
            </p>
          </div>
        </div>

        <a
          href={`mailto:${profileConfig.email}`}
          className="flex items-center gap-3 rounded-xl border border-white/10 bg-slate-900/40 p-3.5 transition hover:border-cyan-400/40"
        >
          <Mail className="h-4 w-4 shrink-0 text-cyan-400" />
          <div className="min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Email
            </p>
            <p className="truncate text-xs font-medium text-slate-100">
              {profileConfig.email}
            </p>
          </div>
        </a>

        <a
          href={`tel:${profileConfig.phone.replace(/\s+/g, '')}`}
          className="flex items-center gap-3 rounded-xl border border-white/10 bg-slate-900/40 p-3.5 transition hover:border-cyan-400/40"
        >
          <Phone className="h-4 w-4 shrink-0 text-cyan-400" />
          <div className="min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Phone
            </p>
            <p className="truncate text-xs font-medium text-slate-100">
              {profileConfig.phone}
            </p>
          </div>
        </a>
      </div>

      {/* Links & Actions */}
      <div className="flex flex-wrap items-center gap-3">
        {github && (
          <a
            href={github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-slate-900/70 px-4 py-2.5 text-xs font-medium text-slate-100 transition hover:border-cyan-400/50 hover:text-white"
          >
            <Github className="h-4 w-4 text-cyan-300" />
            <span>GitHub</span>
            <ExternalLink className="h-3 w-3 text-slate-400" />
          </a>
        )}

        {linkedin && (
          <a
            href={linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-slate-900/70 px-4 py-2.5 text-xs font-medium text-slate-100 transition hover:border-cyan-400/50 hover:text-white"
          >
            <Linkedin className="h-4 w-4 text-cyan-300" />
            <span>LinkedIn</span>
            <ExternalLink className="h-3 w-3 text-slate-400" />
          </a>
        )}

        <a
          href={profileConfig.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          download={profileConfig.resumeFilename}
          className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-4 py-2.5 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/25"
        >
          <FileText className="h-4 w-4" />
          <span>Download Resume</span>
        </a>

        {onOpenApp && (
          <button
            type="button"
            onClick={() => onOpenApp('projects')}
            className="ml-auto inline-flex items-center gap-2 rounded-xl border border-violet-400/35 bg-violet-500/15 px-4 py-2.5 text-xs font-medium text-violet-200 transition hover:bg-violet-500/25"
          >
            Explore Projects
          </button>
        )}
      </div>
    </div>
  );
}
