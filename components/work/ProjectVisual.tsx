import { ExternalLink, Globe, Layers, QrCode, Compass, Building2 } from 'lucide-react';
import type { CaseStudy } from '@/lib/data/projects';

interface ProjectVisualProps {
  project: CaseStudy;
  compact?: boolean;
}

const themeStyles: Record<
  CaseStudy['visualTheme'],
  { bg: string; badge: string; accent: string; domain: string }
> = {
  hospitality: {
    bg: 'from-slate-900 via-slate-800 to-teal-950',
    badge: 'bg-teal-500/15 text-teal-200 border-teal-400/30',
    accent: 'text-teal-300',
    domain: 'glenfallsrest.com',
  },
  travel: {
    bg: 'from-slate-900 via-blue-950 to-slate-900',
    badge: 'bg-blue-500/15 text-blue-200 border-blue-400/30',
    accent: 'text-blue-300',
    domain: 'jetsera.com',
  },
  platform: {
    bg: 'from-slate-950 via-slate-900 to-indigo-950',
    badge: 'bg-sky-500/15 text-sky-200 border-sky-400/30',
    accent: 'text-sky-300',
    domain: 'digimind.top',
  },
  utility: {
    bg: 'from-slate-900 via-slate-800 to-slate-900',
    badge: 'bg-emerald-500/15 text-emerald-200 border-emerald-400/30',
    accent: 'text-emerald-300',
    domain: 'vebuild.com/tools/qr-generator',
  },
  commerce: {
    bg: 'from-slate-900 via-slate-800 to-blue-950',
    badge: 'bg-blue-500/15 text-blue-200 border-blue-400/30',
    accent: 'text-blue-300',
    domain: 'vebuild.com',
  },
};

function ThemeIcon({ theme, className }: { theme: CaseStudy['visualTheme']; className?: string }) {
  switch (theme) {
    case 'hospitality':
      return <Building2 className={className} aria-hidden="true" />;
    case 'travel':
      return <Compass className={className} aria-hidden="true" />;
    case 'platform':
      return <Layers className={className} aria-hidden="true" />;
    case 'utility':
      return <QrCode className={className} aria-hidden="true" />;
    default:
      return <Globe className={className} aria-hidden="true" />;
  }
}

export default function ProjectVisual({
  project,
  compact = false,
}: ProjectVisualProps) {
  const style = themeStyles[project.visualTheme];

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${style.bg} ${
        compact ? 'p-5' : 'p-6 sm:p-8'
      } text-white`}
    >
      <div className="bg-navy-grid pointer-events-none absolute inset-0 opacity-60" />

      {/* Browser Header Bar */}
      <div className="relative flex items-center justify-between rounded-t-xl border border-white/10 bg-slate-950/70 px-3.5 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-slate-500" />
          <span className="h-2 w-2 rounded-full bg-slate-500" />
          <span className="h-2 w-2 rounded-full bg-slate-500" />
        </div>
        <span className="truncate px-2 font-mono text-[11px] text-slate-300">
          {style.domain}
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-teal-300">
          {project.status}
        </span>
      </div>

      {/* Browser Content Canvas */}
      <div className="relative rounded-b-xl border-x border-b border-white/10 bg-white/[0.04] p-4 backdrop-blur-xs sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${style.badge}`}
            >
              {project.projectKind}
            </span>
            <h4
              className={`mt-2.5 font-heading font-bold text-white ${
                compact ? 'text-lg' : 'text-xl sm:text-2xl'
              }`}
            >
              {project.name}
            </h4>
            <p className="mt-1 text-xs text-slate-300">{project.industry}</p>
          </div>
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5">
            <ThemeIcon theme={project.visualTheme} className={`h-5 w-5 ${style.accent}`} />
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
          {project.visualHighlights.map((highlight) => (
            <div
              key={highlight}
              className="rounded-lg border border-white/10 bg-slate-950/40 px-3 py-2 text-[11px] font-medium text-slate-200"
            >
              {highlight}
            </div>
          ))}
        </div>

        {!compact && project.liveUrl && (
          <div className="mt-4 flex justify-end">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200 underline-offset-4 hover:text-white hover:underline"
            >
              <span>{project.liveUrlLabel || 'Open Live Site'}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
