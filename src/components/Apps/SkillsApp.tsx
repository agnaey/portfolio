import { Suspense, lazy, useState } from 'react';
import { ExternalLink, X, Cpu } from 'lucide-react';
import {
  skillsData,
  skillCategories,
  SkillCategory,
  SkillItem,
} from '../../data/skills';
import { SceneErrorBoundary } from '../ErrorBoundary/SceneErrorBoundary';

const SkillsOrbitScene = lazy(() =>
  import('../../scenes/SkillsOrbitScene').then((m) => ({
    default: m.SkillsOrbitScene,
  }))
);

interface SkillsAppProps {
  webglSupported: boolean;
  prefersReducedMotion: boolean;
}

export function SkillsApp({
  webglSupported,
  prefersReducedMotion,
}: SkillsAppProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | SkillCategory>('All');
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(skillsData[0]);

  const filteredSkills =
    selectedCategory === 'All'
      ? skillsData
      : skillsData.filter((s) => s.category === selectedCategory);

  const handleCategoryChange = (cat: 'All' | SkillCategory) => {
    setSelectedCategory(cat);
    const nextFiltered =
      cat === 'All' ? skillsData : skillsData.filter((s) => s.category === cat);
    if (
      selectedSkill &&
      !nextFiltered.some((s) => s.id === selectedSkill.id) &&
      nextFiltered.length > 0
    ) {
      setSelectedSkill(nextFiltered[0]);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300">
            Interactive 3D Tech Ecosystem
          </p>
          <h2 className="mt-1 font-display text-xl font-bold text-white">
            Technical Stack & Tools
          </h2>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-1.5">
          {(['All', ...skillCategories] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] transition ${
                selectedCategory === cat
                  ? 'border-cyan-400/60 bg-cyan-500/20 text-cyan-200'
                  : 'border-white/10 bg-slate-900/50 text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* 3D Interactive Orbit Environment + Selected Skill Info Panel */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        <div className="relative h-56 overflow-hidden rounded-2xl border border-white/10 bg-[#060a14] lg:col-span-3 lg:h-64">
          {webglSupported ? (
            <SceneErrorBoundary
              fallback={
                <div className="flex h-full items-center justify-center p-4 text-xs text-slate-400">
                  3D Skills view unavailable — select any technology below.
                </div>
              }
            >
              <Suspense
                fallback={
                  <div className="flex h-full items-center justify-center font-mono text-xs text-slate-400">
                    Loading 3D skills orbit...
                  </div>
                }
              >
                <SkillsOrbitScene
                  skills={filteredSkills}
                  selectedId={selectedSkill?.id ?? null}
                  onSelect={setSelectedSkill}
                  prefersReducedMotion={prefersReducedMotion}
                />
              </Suspense>
            </SceneErrorBoundary>
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-2 p-4 text-center">
              <Cpu className="h-7 w-7 text-cyan-400" />
              <p className="text-xs text-slate-300">
                WebGL disabled — click any technology card below to inspect details.
              </p>
            </div>
          )}
          <span className="pointer-events-none absolute bottom-2.5 left-3 rounded-md bg-slate-950/75 px-2 py-0.5 font-mono text-[10px] text-slate-400">
            Drag to rotate • Click node to inspect
          </span>
        </div>

        {/* Selected Skill Info Window */}
        <div className="flex flex-col justify-between rounded-2xl border border-cyan-400/25 bg-slate-900/65 p-4 lg:col-span-2">
          {selectedSkill ? (
            <>
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-slate-950/80 p-2">
                      <img
                        src={selectedSkill.icon}
                        alt={selectedSkill.name}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-300">
                        {selectedSkill.category}
                      </span>
                      <h3 className="font-display text-lg font-bold text-white">
                        {selectedSkill.name}
                      </h3>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedSkill(null)}
                    aria-label="Clear selected skill"
                    className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <p className="mt-3 text-xs font-medium text-slate-200">
                  {selectedSkill.shortDescription}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  {selectedSkill.purpose}
                </p>
              </div>

              <a
                href={selectedSkill.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-lg border border-cyan-400/35 bg-cyan-500/10 px-3 py-1.5 font-mono text-[11px] text-cyan-200 transition hover:bg-cyan-500/20"
              >
                <span>Official Documentation</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </>
          ) : (
            <div className="flex h-full items-center justify-center text-center text-xs text-slate-400">
              Click any technology below or in the 3D orbit to view what it is used for.
            </div>
          )}
        </div>
      </div>

      {/* Recognizable Icon Grid */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4">
        {filteredSkills.map((skill) => {
          const isSelected = selectedSkill?.id === skill.id;
          return (
            <button
              key={skill.id}
              type="button"
              onClick={() => setSelectedSkill(skill)}
              className={`flex items-center gap-3 rounded-xl border p-3 text-left transition ${
                isSelected
                  ? 'border-cyan-400/60 bg-cyan-500/15 shadow-[0_0_20px_rgba(56,189,248,0.12)]'
                  : 'border-white/10 bg-slate-900/45 hover:border-white/25 hover:bg-slate-900/75'
              }`}
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-slate-950/75 p-1.5">
                <img
                  src={skill.icon}
                  alt={skill.name}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-white">
                  {skill.name}
                </p>
                <p className="truncate font-mono text-[10px] text-slate-400">
                  {skill.category}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
