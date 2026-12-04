import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from 'react';
import { profileConfig } from '../../data/profile';
import { skillsData } from '../../data/skills';
import { projectsData } from '../../data/projects';
import { educationData } from '../../data/education';
import { AppId } from '../../types/os';

interface TerminalLine {
  id: number;
  type: 'input' | 'output' | 'error' | 'accent';
  text: string;
}

interface TerminalAppProps {
  onOpenApp?: (id: AppId) => void;
}

const INITIAL_LINES: TerminalLine[] = [
  {
    id: 1,
    type: 'accent',
    text: 'AGNAEY_OS Terminal v2.4 — Interactive Developer Shell',
  },
  {
    id: 2,
    type: 'output',
    text: 'Type "help" to list available commands.',
  },
];

export function TerminalApp({ onOpenApp }: TerminalAppProps) {
  const [lines, setLines] = useState<TerminalLine[]>(INITIAL_LINES);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextId = useRef(10);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  const appendLines = (newLines: Omit<TerminalLine, 'id'>[]) => {
    setLines((prev) => [
      ...prev,
      ...newLines.map((line) => ({
        ...line,
        id: nextId.current++,
      })),
    ]);
  };

  const executeCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    setHistory((prev) => [trimmed, ...prev]);
    setHistoryIndex(-1);

    const [cmdRaw, ...args] = trimmed.split(/\s+/);
    const cmd = cmdRaw.toLowerCase();

    if (cmd === 'clear') {
      setLines([]);
      return;
    }

    appendLines([{ type: 'input', text: `visitor@agnaey-os:~$ ${trimmed}` }]);

    switch (cmd) {
      case 'help':
        appendLines([
          { type: 'accent', text: 'Available commands:' },
          { type: 'output', text: '  help        Show available commands' },
          { type: 'output', text: '  about       Display Agnaey’s introduction' },
          { type: 'output', text: '  skills      Display technical skills' },
          { type: 'output', text: '  projects    Display portfolio projects' },
          { type: 'output', text: '  education   Display education & experience' },
          { type: 'output', text: '  contact     Display contact information' },
          { type: 'output', text: '  github      Open GitHub profile' },
          { type: 'output', text: '  linkedin    Open LinkedIn profile' },
          { type: 'output', text: '  open <app>  Launch desktop app (profile, about, skills, projects, education, contact)' },
          { type: 'output', text: '  clear       Clear terminal output' },
        ]);
        break;

      case 'about':
        appendLines([
          { type: 'accent', text: `${profileConfig.name} — ${profileConfig.roleLine}` },
          { type: 'output', text: profileConfig.about.summary },
        ]);
        break;

      case 'skills':
        appendLines([
          { type: 'accent', text: 'Technical Stack:' },
          {
            type: 'output',
            text: skillsData.map((s) => `${s.name} (${s.category})`).join('  •  '),
          },
        ]);
        break;

      case 'projects':
        appendLines([
          { type: 'accent', text: 'Projects:' },
          ...projectsData.map((p) => ({
            type: 'output' as const,
            text: `[${p.index}] ${p.title} — ${p.technologies.join(', ')}${
              p.githubUrl ? ` (${p.githubUrl})` : ''
            }`,
          })),
        ]);
        break;

      case 'education':
        appendLines([
          { type: 'accent', text: 'Education & Experience Timeline:' },
          ...educationData.map((e) => ({
            type: 'output' as const,
            text: `${e.period} | ${e.program} — ${e.institution}`,
          })),
        ]);
        break;

      case 'contact':
        appendLines([
          { type: 'accent', text: 'Contact Information:' },
          { type: 'output', text: `Email:    ${profileConfig.email}` },
          { type: 'output', text: `Phone:    ${profileConfig.phone}` },
          { type: 'output', text: `Location: ${profileConfig.location}` },
          ...profileConfig.socials.map((s) => ({
            type: 'output' as const,
            text: `${s.label.padEnd(9)} ${s.url}`,
          })),
        ]);
        break;

      case 'github': {
        const gh = profileConfig.socials.find((s) => s.id === 'github');
        if (gh) {
          window.open(gh.url, '_blank', 'noopener,noreferrer');
          appendLines([
            { type: 'accent', text: `Opening GitHub profile: ${gh.url}` },
          ]);
        }
        break;
      }

      case 'linkedin': {
        const li = profileConfig.socials.find((s) => s.id === 'linkedin');
        if (li) {
          window.open(li.url, '_blank', 'noopener,noreferrer');
          appendLines([
            { type: 'accent', text: `Opening LinkedIn profile: ${li.url}` },
          ]);
        }
        break;
      }

      case 'open': {
        const target = (args[0] || '').toLowerCase() as AppId;
        const valid: AppId[] = [
          'profile',
          'about',
          'skills',
          'projects',
          'education',
          'contact',
        ];
        if (valid.includes(target) && onOpenApp) {
          onOpenApp(target);
          appendLines([{ type: 'accent', text: `Launching ${target} window...` }]);
        } else {
          appendLines([
            {
              type: 'error',
              text: `Usage: open <${valid.join('|')}>`,
            },
          ]);
        }
        break;
      }

      default:
        appendLines([
          {
            type: 'error',
            text: `Command not found: "${cmd}". Type "help" for available commands.`,
          },
        ]);
        break;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    executeCommand(input);
    setInput('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(nextIdx);
      setInput(history[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInput(history[nextIdx]);
      }
    }
  };

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="flex h-full min-h-[300px] flex-col rounded-xl border border-white/10 bg-[#04070d] p-4 font-mono text-xs"
    >
      {/* Quick Command Chips */}
      <div className="mb-3 flex flex-wrap gap-1.5 border-b border-white/10 pb-2.5">
        {['help', 'about', 'skills', 'projects', 'education', 'contact', 'clear'].map(
          (cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => executeCommand(cmd)}
              className="rounded-md border border-white/10 bg-slate-900/80 px-2 py-0.5 text-[11px] text-cyan-300 transition hover:border-cyan-400/50 hover:bg-cyan-500/15"
            >
              {cmd}
            </button>
          )
        )}
      </div>

      {/* Output */}
      <div className="os-scroll flex-1 space-y-1.5 overflow-y-auto pr-1">
        {lines.map((line) => (
          <div
            key={line.id}
            className={`whitespace-pre-wrap break-words leading-relaxed ${
              line.type === 'input'
                ? 'text-slate-400'
                : line.type === 'accent'
                ? 'text-cyan-300'
                : line.type === 'error'
                ? 'text-rose-400'
                : 'text-slate-200'
            }`}
          >
            {line.text}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Prompt */}
      <form
        onSubmit={handleSubmit}
        className="mt-3 flex items-center gap-2 border-t border-white/10 pt-2.5"
      >
        <span className="shrink-0 text-cyan-400">visitor@agnaey-os:~$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="type a command..."
          aria-label="Terminal command input"
          className="w-full bg-transparent text-slate-100 placeholder:text-slate-600 focus:outline-none"
        />
      </form>
    </div>
  );
}
