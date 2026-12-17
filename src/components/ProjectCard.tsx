import {
  ArrowUpRight,
  Clock,
  ExternalLink,
  FileText,
  Lock,
  Star,
} from 'lucide-react';
import type {
  GitHubRepoSummary,
  ProjectCaseStudy,
  ProjectLink,
} from '../types/portfolio';
import { ProjectIllustration } from './ProjectIllustration';

export interface ProjectCardProps {
  project: ProjectCaseStudy;
  githubRepo?: GitHubRepoSummary;
  onSelect: (project: ProjectCaseStudy) => void;
  index?: number;
}

const STATUS_LABEL: Record<ProjectCaseStudy['status'], string> = {
  active: 'Ativo',
  completed: 'Concluído',
  'in-progress': 'Em desenvolvimento',
  archived: 'Arquivado',
};

/**
 * Minimalist GitHub mark SVG (16x16 viewBox) safe against icon-library deprecations.
 */
export function GitHubIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

/**
 * Formats an ISO date string into a concise pt-BR date label.
 */
export function FormattedDate({ isoDate }: { isoDate: string }) {
  const parsed = new Date(isoDate);
  const label = Number.isNaN(parsed.getTime())
    ? isoDate
    : new Intl.DateTimeFormat('pt-BR', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }).format(parsed);
  return <>{label}</>;
}

function getSafeLinks(links: ProjectLink[]): ProjectLink[] {
  return links.filter((link) => {
    const trimmed = link.url.trim();
    return trimmed.startsWith('https://') || trimmed.startsWith('http://');
  });
}

function getLinkIcon(kind: ProjectLink['kind'], sizeClass: string) {
  switch (kind) {
    case 'github':
      return <GitHubIcon className={sizeClass} />;
    case 'docs':
      return <FileText className={sizeClass} />;
    case 'demo':
    case 'other':
    default:
      return <ExternalLink className={sizeClass} />;
  }
}

/**
 * Renders verified HTTP(S) project links without inventing URLs for private repos.
 */
export function ProjectLinksList({
  links,
  size = 'sm',
}: {
  links: ProjectLink[];
  size?: 'sm' | 'md';
}) {
  const safeLinks = getSafeLinks(links);
  if (safeLinks.length === 0) {
    return null;
  }

  const iconClass = size === 'md' ? 'w-4 h-4' : 'w-3.5 h-3.5';
  const paddingClass = size === 'md' ? 'px-3.5 py-2' : 'px-2.5 py-1.5';

  return (
    <>
      {safeLinks.map((link) => (
        <a
          key={`${link.kind}-${link.url}`}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1.5 rounded-lg border ${paddingClass} text-xs font-medium transition-colors hover:border-[var(--border-strong)]`}
          style={{
            backgroundColor: 'var(--bg-surface-elevated)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-primary)',
          }}
        >
          {getLinkIcon(link.kind, iconClass)}
          <span>{link.label}</span>
        </a>
      ))}
    </>
  );
}

export function ProjectCard({
  project,
  githubRepo,
  onSelect,
  index = 0,
}: ProjectCardProps) {
  const safeLinks = getSafeLinks(project.links);
  const hasPublicRepoLink = safeLinks.some((link) => link.kind === 'github');
  const privateRepo = !hasPublicRepoLink && !githubRepo;
  const visibleTechs = project.technologies.slice(0, 5);
  const hiddenTechCount = Math.max(0, project.technologies.length - visibleTechs.length);
  const lastUpdated = githubRepo?.pushedAt || githubRepo?.updatedAt;

  return (
    <article
      className="group flex flex-col rounded-xl border p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)',
        transitionDelay: `${Math.min(index, 3) * 35}ms`,
      }}
    >
      {/* Architectural Diagram Preview */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => onSelect(project)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            onSelect(project);
          }
        }}
        aria-label={`Abrir estudo de caso de ${project.title}`}
        className="mb-4 cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        <ProjectIllustration
          type={project.illustration}
          projectTitle={project.title}
          className="transition-colors duration-200 group-hover:border-[var(--border-strong)]"
        />
      </div>

      {/* Category & Status Row */}
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
        <span
          className="font-mono text-xs tracking-tight"
          style={{ color: 'var(--text-muted)' }}
        >
          {project.category}
          {project.year ? ` · ${project.year}` : ''}
        </span>

        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium whitespace-nowrap"
            style={{
              backgroundColor: 'var(--bg-surface-elevated)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{
                backgroundColor:
                  project.status === 'active'
                    ? 'var(--status-available)'
                    : 'var(--accent-primary)',
              }}
              aria-hidden="true"
            />
            {STATUS_LABEL[project.status]}
          </span>

          {privateRepo ? (
            <span
              className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium whitespace-nowrap"
              style={{
                backgroundColor: 'var(--accent-soft)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--accent-primary)',
              }}
            >
              <Lock className="w-3 h-3" aria-hidden="true" />
              Repositório privado
            </span>
          ) : null}
        </div>
      </div>

      {/* Title & Subtitle */}
      <div className="mb-2.5">
        <h3
          className="text-lg font-semibold tracking-tight transition-colors group-hover:text-[var(--accent-primary)]"
          style={{ color: 'var(--text-primary)' }}
        >
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="text-left cursor-pointer"
          >
            {project.title}
          </button>
        </h3>
        <p className="text-xs font-medium mt-0.5" style={{ color: 'var(--text-muted)' }}>
          {project.subtitle}
        </p>
      </div>

      {/* Short Description */}
      <p
        className="text-sm leading-relaxed mb-4 flex-1"
        style={{ color: 'var(--text-secondary)' }}
      >
        {project.shortDescription}
      </p>

      {/* Technology Tags */}
      <div className="mb-4 flex flex-wrap gap-1.5" aria-label="Tecnologias utilizadas">
        {visibleTechs.map((tech) => (
          <span
            key={tech}
            className="rounded-md border px-2 py-0.5 font-mono text-[11px]"
            style={{
              backgroundColor: 'var(--bg-surface-elevated)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
          >
            {tech}
          </span>
        ))}
        {hiddenTechCount > 0 ? (
          <span
            className="rounded-md border px-2 py-0.5 font-mono text-[11px]"
            style={{
              backgroundColor: 'var(--bg-surface-elevated)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-muted)',
            }}
          >
            +{hiddenTechCount}
          </span>
        ) : null}
      </div>

      {/* Synced GitHub Metadata (rendered only when live/fallback repo match exists) */}
      {githubRepo ? (
        <div
          className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 rounded-lg border px-3 py-2 font-mono text-xs"
          style={{
            backgroundColor: 'var(--bg-primary)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-muted)',
          }}
        >
          <span className="inline-flex items-center gap-1" title="Estrelas no GitHub">
            <Star className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
            <span>{githubRepo.stars}</span>
          </span>
          {lastUpdated ? (
            <span className="inline-flex items-center gap-1" title="Última atualização no GitHub">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                Atualizado em <FormattedDate isoDate={lastUpdated} />
              </span>
            </span>
          ) : null}
        </div>
      ) : null}

      {/* Card Footer Actions */}
      <div
        className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3 border-t"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="flex flex-wrap items-center gap-2">
          <ProjectLinksList links={safeLinks} size="sm" />

          {safeLinks.length === 0 && privateRepo ? (
            <span
              className="inline-flex items-center gap-1.5 text-xs font-mono"
              style={{ color: 'var(--text-muted)' }}
            >
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Código fechado</span>
            </span>
          ) : null}
        </div>

        <button
          type="button"
          onClick={() => onSelect(project)}
          className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium text-white transition-colors cursor-pointer"
          style={{ backgroundColor: 'var(--accent-primary)' }}
        >
          <span>Ver detalhes</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
