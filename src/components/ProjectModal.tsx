import { useEffect, useId, useRef } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  ExternalLink,
  GitFork,
  Layers,
  Lightbulb,
  Lock,
  Star,
  Target,
  Wrench,
  X,
} from 'lucide-react';
import type {
  GitHubRepoSummary,
  ProjectCaseStudy,
} from '../types/portfolio';
import {
  FormattedDate,
  ProjectLinksList,
} from './ProjectCard';
import { ProjectIllustration } from './ProjectIllustration';

export interface ProjectModalProps {
  project: ProjectCaseStudy | null;
  githubRepo?: GitHubRepoSummary;
  onClose: () => void;
}

function ModalSectionHeader({
  step,
  title,
  icon,
}: {
  step: string;
  title: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="mb-3 flex items-center gap-2.5">
      <span
        className="inline-flex h-6 min-w-6 items-center justify-center rounded-md border px-1.5 font-mono text-[11px] font-semibold"
        style={{
          backgroundColor: 'var(--accent-soft)',
          borderColor: 'var(--border-subtle)',
          color: 'var(--accent-primary)',
        }}
      >
        {step}
      </span>
      <span style={{ color: 'var(--text-muted)' }} aria-hidden="true">
        {icon}
      </span>
      <h3
        className="text-sm font-semibold tracking-tight uppercase"
        style={{ color: 'var(--text-primary)' }}
      >
        {title}
      </h3>
    </div>
  );
}

export function ProjectModal({
  project,
  githubRepo,
  onClose,
}: ProjectModalProps) {
  const titleId = useId();
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) {
      return;
    }

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus the close button once the dialog mounts for keyboard accessibility.
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus();
    };
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  const safeLinks = project.links.filter((link) => {
    const trimmed = link.url.trim();
    return trimmed.startsWith('https://') || trimmed.startsWith('http://');
  });
  const hasPublicRepoLink = safeLinks.some((link) => link.kind === 'github');
  const privateRepo = !hasPublicRepoLink && !githubRepo;
  const lastUpdated = githubRepo?.pushedAt || githubRepo?.updatedAt;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border shadow-2xl"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-strong)',
        }}
      >
        {/* Sticky Dialog Header */}
        <header
          className="flex items-start justify-between gap-4 border-b px-6 py-5"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="min-w-0">
            <div className="mb-1.5 flex flex-wrap items-center gap-2">
              <span
                className="font-mono text-xs"
                style={{ color: 'var(--text-muted)' }}
              >
                {project.category}
                {project.year ? ` · ${project.year}` : ''}
              </span>

              {privateRepo ? (
                <span
                  className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[11px] font-medium"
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

            <h2
              id={titleId}
              className="text-xl sm:text-2xl font-bold tracking-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              {project.title}
            </h2>
            <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
              {project.subtitle}
            </p>

            {githubRepo ? (
              <div
                className="mt-3 flex flex-wrap items-center gap-4 font-mono text-xs"
                style={{ color: 'var(--text-muted)' }}
              >
                <span className="inline-flex items-center gap-1">
                  <Star className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
                  {githubRepo.stars} stars
                </span>
                <span className="inline-flex items-center gap-1">
                  <GitFork className="w-3.5 h-3.5" aria-hidden="true" />
                  {githubRepo.forks} forks
                </span>
                {lastUpdated ? (
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    Atualizado em <FormattedDate isoDate={lastUpdated} />
                  </span>
                ) : null}
              </div>
            ) : null}
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar modal"
            className="shrink-0 rounded-lg border p-2 transition-colors hover:border-[var(--border-strong)] cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-surface-elevated)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </header>

        {/* Scrollable Case Study Content (8 Mandatory Sections) */}
        <div className="overflow-y-auto px-6 py-6 space-y-8">
          {/* 1. Problema que o projeto resolve */}
          <section aria-label="Problema que o projeto resolve">
            <ModalSectionHeader
              step="01"
              title="Problema que o projeto resolve"
              icon={<AlertTriangle className="w-4 h-4" />}
            />
            <p
              className="text-sm leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              {project.problem}
            </p>
          </section>

          {/* 2. Objetivo */}
          <section aria-label="Objetivo">
            <ModalSectionHeader
              step="02"
              title="Objetivo"
              icon={<Target className="w-4 h-4" />}
            />
            <p
              className="text-sm leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              {project.objective}
            </p>
          </section>

          {/* 3. Arquitetura */}
          <section aria-label="Arquitetura">
            <ModalSectionHeader
              step="03"
              title="Arquitetura"
              icon={<Layers className="w-4 h-4" />}
            />
            <p
              className="text-sm leading-relaxed mb-4"
              style={{ color: 'var(--text-secondary)' }}
            >
              {project.architecture.description}
            </p>

            <ProjectIllustration
              type={project.illustration}
              projectTitle={project.title}
              className="mb-4"
            />

            {project.architecture.layers.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                {project.architecture.layers.map((layer) => (
                  <div
                    key={layer.name}
                    className="rounded-xl border p-3.5"
                    style={{
                      backgroundColor: 'var(--bg-surface-elevated)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <h4
                      className="font-mono text-xs font-semibold mb-1"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {layer.name}
                    </h4>
                    <p
                      className="text-xs leading-relaxed mb-2.5"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {layer.responsibility}
                    </p>
                    {layer.technologies.length > 0 ? (
                      <div className="flex flex-wrap gap-1">
                        {layer.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border px-1.5 py-0.5 font-mono text-[10px]"
                            style={{
                              backgroundColor: 'var(--bg-surface)',
                              borderColor: 'var(--border-subtle)',
                              color: 'var(--text-muted)',
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            ) : null}

            {project.architecture.dataFlow ? (
              <div
                className="rounded-xl border p-3.5 overflow-x-auto"
                style={{
                  backgroundColor: 'var(--bg-primary)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <div
                  className="font-mono text-[10px] uppercase tracking-wider mb-1.5"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Fluxo de dados
                </div>
                <pre
                  className="font-mono text-xs whitespace-pre-wrap leading-relaxed m-0"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {project.architecture.dataFlow}
                </pre>
              </div>
            ) : null}
          </section>

          {/* 4. Tecnologias utilizadas */}
          <section aria-label="Tecnologias utilizadas">
            <ModalSectionHeader
              step="04"
              title="Tecnologias utilizadas"
              icon={<Wrench className="w-4 h-4" />}
            />
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border px-2.5 py-1 font-mono text-xs"
                  style={{
                    backgroundColor: 'var(--bg-surface-elevated)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* 5. Funcionalidades */}
          <section aria-label="Funcionalidades">
            <ModalSectionHeader
              step="05"
              title="Funcionalidades"
              icon={<CheckCircle2 className="w-4 h-4" />}
            />
            <ul className="space-y-2">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: 'var(--accent-primary)' }}
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 6. Desafios técnicos */}
          <section aria-label="Desafios técnicos">
            <ModalSectionHeader
              step="06"
              title="Desafios técnicos"
              icon={<AlertTriangle className="w-4 h-4" />}
            />
            <ul className="space-y-2">
              {project.challenges.map((challenge) => (
                <li
                  key={challenge}
                  className="flex items-start gap-2.5 text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: 'var(--text-muted)' }}
                    aria-hidden="true"
                  />
                  <span>{challenge}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 7. Aprendizados */}
          <section aria-label="Aprendizados">
            <ModalSectionHeader
              step="07"
              title="Aprendizados"
              icon={<Lightbulb className="w-4 h-4" />}
            />
            <ul className="space-y-2">
              {project.learnings.map((learning) => (
                <li
                  key={learning}
                  className="flex items-start gap-2.5 text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: 'var(--status-available)' }}
                    aria-hidden="true"
                  />
                  <span>{learning}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 8. Links e documentação */}
          <section aria-label="Links e documentação">
            <ModalSectionHeader
              step="08"
              title="Links e documentação"
              icon={<ExternalLink className="w-4 h-4" />}
            />

            {privateRepo ? (
              <div
                className="mb-4 flex items-start gap-3 rounded-xl border p-4"
                style={{
                  backgroundColor: 'var(--bg-surface-elevated)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <Lock
                  className="w-4 h-4 mt-0.5 shrink-0"
                  style={{ color: 'var(--accent-primary)' }}
                  aria-hidden="true"
                />
                <div className="text-sm">
                  <p className="font-medium" style={{ color: 'var(--text-primary)' }}>
                    Repositório privado
                  </p>
                  <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    O código-fonte deste projeto encontra-se em repositório privado no momento e não possui link público disponível no GitHub.
                  </p>
                </div>
              </div>
            ) : null}

            {safeLinks.length > 0 ? (
              <div className="flex flex-wrap gap-2.5">
                <ProjectLinksList links={safeLinks} size="md" />
              </div>
            ) : !privateRepo ? (
              <p className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                Nenhum link externo configurado para este projeto.
              </p>
            ) : null}
          </section>
        </div>
      </div>
    </div>
  );
}
