import { useState } from 'react';
import {
  FolderGit2,
  ArrowLeft,
  Github,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Code2,
} from 'lucide-react';
import { projectsData, ProjectItem } from '../../data/projects';

export function ProjectsApp() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  if (selectedProject) {
    return (
      <div className="space-y-5">
        <button
          type="button"
          onClick={() => setSelectedProject(null)}
          className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-slate-900/65 px-3 py-1.5 font-mono text-xs text-slate-200 transition hover:border-cyan-400/40 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-cyan-400" />
          <span>Back to All Projects</span>
        </button>

        {/* Project Detail Header */}
        <div className="space-y-3 rounded-2xl border border-white/10 bg-slate-900/55 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs text-cyan-300">
              PROJECT #{selectedProject.index}
            </span>
            <span className="rounded-full border border-white/10 bg-slate-950/70 px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
              {selectedProject.liveStatusNote}
            </span>
          </div>

          <h2 className="font-display text-2xl font-bold text-white">
            {selectedProject.title}
          </h2>
          <p className="text-xs font-medium text-cyan-300/90">
            {selectedProject.subtitle}
          </p>
          <p className="text-sm leading-relaxed text-slate-300">
            {selectedProject.description}
          </p>

          {/* Action Links */}
          <div className="flex flex-wrap gap-2.5 pt-2">
            {selectedProject.githubUrl && (
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-slate-950/70 px-4 py-2 text-xs font-medium text-white transition hover:border-cyan-400/50"
              >
                <Github className="h-4 w-4 text-cyan-300" />
                <span>View on GitHub</span>
                <ExternalLink className="h-3 w-3 text-slate-400" />
              </a>
            )}
            {selectedProject.liveUrl && (
              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/45 bg-cyan-500/15 px-4 py-2 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/25"
              >
                <span>Open Live Demo</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>

        {/* Screenshot */}
        {selectedProject.image && (
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950/80">
            <img
              src={selectedProject.image}
              alt={`${selectedProject.title} screenshot`}
              className="max-h-72 w-full object-cover object-top"
            />
          </div>
        )}

        {/* Technologies */}
        <div className="rounded-2xl border border-white/10 bg-slate-900/45 p-4">
          <div className="mb-2.5 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-300">
            <Code2 className="h-4 w-4 text-cyan-400" />
            <span>Technologies Used</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {selectedProject.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-cyan-400/25 bg-cyan-500/10 px-2.5 py-1 font-mono text-xs text-cyan-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Implemented vs Incomplete/Planned */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-emerald-400/20 bg-emerald-950/15 p-4">
            <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-300">
              <CheckCircle2 className="h-4 w-4" />
              <span>Implemented Features</span>
            </h3>
            <ul className="mt-3 space-y-2">
              {selectedProject.implementedFeatures.map((feat) => (
                <li key={feat} className="flex items-start gap-2 text-xs text-slate-200">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {selectedProject.incompleteOrPlanned &&
            selectedProject.incompleteOrPlanned.length > 0 && (
              <div className="rounded-2xl border border-amber-400/20 bg-amber-950/15 p-4">
                <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-amber-300">
                  <AlertCircle className="h-4 w-4" />
                  <span>Incomplete / Scope Notes</span>
                </h3>
                <ul className="mt-3 space-y-2">
                  {selectedProject.incompleteOrPlanned.map((note) => (
                    <li key={note} className="flex items-start gap-2 text-xs text-slate-200">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300">
          Project Explorer // {projectsData.length} Repositories & Builds
        </p>
        <h2 className="mt-1 font-display text-xl font-bold text-white">
          My Projects
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {projectsData.map((project) => (
          <button
            key={project.id}
            type="button"
            onClick={() => setSelectedProject(project)}
            className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-900/55 text-left transition hover:-translate-y-0.5 hover:border-cyan-400/45 hover:shadow-[0_12px_35px_rgba(0,0,0,0.5)]"
          >
            {project.image && (
              <div className="relative h-36 w-full overflow-hidden border-b border-white/10 bg-slate-950">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-md border border-white/15 bg-slate-950/80 px-2 py-0.5 font-mono text-[10px] text-cyan-300 backdrop-blur-sm">
                  #{project.index}
                </span>
              </div>
            )}

            <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <div className="flex items-center gap-2 text-cyan-300">
                  <FolderGit2 className="h-4 w-4 shrink-0" />
                  <h3 className="truncate font-display text-base font-semibold text-white">
                    {project.title}
                  </h3>
                </div>
                <p className="mt-1 text-xs font-medium text-cyan-300/80">
                  {project.subtitle}
                </p>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-300">
                  {project.description}
                </p>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5 pt-2">
                {project.technologies.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/10 bg-slate-950/70 px-2 py-0.5 font-mono text-[10px] text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
