import {
  Calendar,
  CheckCircle2,
  CircleDot,
  ExternalLink,
  FileCode,
  GitCommit,
  GitFork,
  GitMerge,
  GitPullRequest,
  Info,
  Users,
} from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import type { OpenSourceContribution } from '../types/portfolio';
import { FormattedDate, GitHubIcon } from './ProjectCard';

export interface OpenSourceProps {
  contributions: OpenSourceContribution[];
  githubUsername?: string;
}

interface ParsedContributionStats {
  commits?: string;
  files?: string;
  diff?: string;
}

function extractContributionStats(summary: string): ParsedContributionStats {
  const commitsMatch = summary.match(/(\d+)\s+commits?/i);
  const filesMatch = summary.match(/(\d+)\s+arquivos?/i);
  const diffMatch = summary.match(/(\+\d+\s*\/\s*-\d+)/);

  return {
    commits: commitsMatch ? `${commitsMatch[1]} commits` : undefined,
    files: filesMatch ? `${filesMatch[1]} arquivos` : undefined,
    diff: diffMatch ? diffMatch[1].replace(/\s+/g, '') : undefined,
  };
}

const TYPE_LABEL: Record<OpenSourceContribution['type'], string> = {
  'pull-request': 'Pull Request',
  issue: 'Issue',
  'fork-contribution': 'Contribuição via Fork',
  'collaborative-project': 'Projeto Colaborativo',
  review: 'Code Review',
  commit: 'Commit',
};

const STATUS_CONFIG: Record<
  OpenSourceContribution['status'],
  { label: string; className: string }
> = {
  merged: {
    label: 'Merged',
    className:
      'bg-violet-500/12 border-violet-500/30 text-violet-700 dark:text-violet-300',
  },
  open: {
    label: 'Open',
    className:
      'bg-emerald-500/12 border-emerald-500/30 text-emerald-700 dark:text-emerald-400',
  },
  active: {
    label: 'Active',
    className:
      'bg-blue-500/12 border-blue-500/30 text-blue-700 dark:text-blue-400',
  },
  closed: {
    label: 'Closed',
    className:
      'bg-[var(--bg-surface-elevated)] border-[var(--border-subtle)] text-[var(--text-secondary)]',
  },
};

function renderContributionIcon(contribution: OpenSourceContribution) {
  if (contribution.type === 'pull-request' && contribution.status === 'merged') {
    return <GitMerge className="w-4 h-4" aria-hidden="true" />;
  }
  switch (contribution.type) {
    case 'pull-request':
      return <GitPullRequest className="w-4 h-4" aria-hidden="true" />;
    case 'issue':
      return <CircleDot className="w-4 h-4" aria-hidden="true" />;
    case 'fork-contribution':
      return <GitFork className="w-4 h-4" aria-hidden="true" />;
    case 'collaborative-project':
      return <Users className="w-4 h-4" aria-hidden="true" />;
    case 'commit':
    case 'review':
    default:
      return <GitCommit className="w-4 h-4" aria-hidden="true" />;
  }
}

export function OpenSource({
  contributions,
  githubUsername = 'Isaias-Morais',
}: OpenSourceProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  // Safeguard: exclude any accidental self-owned repo entry from upstream list.
  const externalContributions = contributions.filter(
    (item) =>
      !item.repository.toLowerCase().startsWith(`${githubUsername.toLowerCase()}/`),
  );

  return (
    <section
      id="open-source"
      ref={ref}
      aria-labelledby="opensource-heading"
      className={`reveal py-20 sm:py-24 px-4 sm:px-6 border-t ${
        isVisible ? 'reveal-visible' : ''
      }`}
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span
              className="inline-block font-mono text-xs uppercase tracking-widest mb-2"
              style={{ color: 'var(--accent-primary)' }}
            >
              // Open Source &amp; Colaborações
            </span>
            <h2
              id="opensource-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              Contribuições em projetos de terceiros
            </h2>
            <p
              className="mt-3 text-sm sm:text-base leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              Contribuições técnicas em projetos colaborativos e pull requests
              enviados a repositórios open source mantidos por outros autores,
              separados dos projetos autorais.
            </p>
          </div>

          <div
            className="inline-flex items-center gap-2 self-start md:self-auto rounded-lg border px-3 py-2 font-mono text-xs"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-muted)',
            }}
          >
            <Info
              className="w-3.5 h-3.5 shrink-0"
              style={{ color: 'var(--accent-primary)' }}
              aria-hidden="true"
            />
            <span>Escopo: repositórios externos (upstream)</span>
          </div>
        </div>

        {/* Contributions List */}
        {externalContributions.length > 0 ? (
          <div className="space-y-4">
            {externalContributions.map((item) => {
              const status = STATUS_CONFIG[item.status] ?? STATUS_CONFIG.active;
              const stats = extractContributionStats(item.summary);
              const hasStats = Boolean(stats.commits || stats.files || stats.diff);

              return (
                <article
                  key={item.id}
                  className="rounded-xl border p-5 sm:p-6 transition-colors hover:border-[var(--border-strong)]"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  {/* Top Metadata Row */}
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${status.className}`}
                      >
                        {renderContributionIcon(item)}
                        <span>{status.label}</span>
                      </span>

                      <span
                        className="font-mono text-xs"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {TYPE_LABEL[item.type]}
                      </span>

                      <span
                        className="text-xs"
                        style={{ color: 'var(--border-strong)' }}
                        aria-hidden="true"
                      >
                        ·
                      </span>

                      <a
                        href={item.repositoryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-medium hover:underline"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        <GitHubIcon className="w-3.5 h-3.5" />
                        <span>{item.repository}</span>
                      </a>
                    </div>

                    <span
                      className="inline-flex items-center gap-1.5 font-mono text-xs"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        <FormattedDate isoDate={item.date} />
                      </span>
                    </span>
                  </div>

                  {/* Contribution Title & Summary */}
                  <h3
                    className="text-base sm:text-lg font-semibold tracking-tight mb-2"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[var(--accent-primary)] transition-colors"
                    >
                      {item.title}
                    </a>
                  </h3>

                  <p
                    className="text-sm leading-relaxed mb-4"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {item.summary}
                  </p>

                  {item.highlights && item.highlights.length > 0 ? (
                    <ul className="space-y-2 mb-4">
                      {item.highlights.map((highlight) => {
                        const colonIndex = highlight.indexOf(':');
                        const hasPrefix = colonIndex > 0 && colonIndex < 48;
                        const prefix = hasPrefix
                          ? highlight.slice(0, colonIndex + 1)
                          : null;
                        const body = hasPrefix
                          ? highlight.slice(colonIndex + 1).trimStart()
                          : highlight;

                        return (
                          <li
                            key={highlight}
                            className="flex items-start gap-2.5 text-sm leading-relaxed"
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0"
                              style={{ color: 'var(--accent-primary)' }}
                              aria-hidden="true"
                            />
                            <span>
                              {prefix ? (
                                <strong
                                  className="font-medium"
                                  style={{ color: 'var(--text-primary)' }}
                                >
                                  {prefix}{' '}
                                </strong>
                              ) : null}
                              {body}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  ) : null}

                  {/* Stats, Metrics, Tech Tags & Direct Link */}
                  <div
                    className="flex flex-wrap items-center justify-between gap-4 pt-3.5 border-t"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      {item.metrics && item.metrics.length > 0 ? (
                        <div className="flex flex-wrap items-center gap-2 mr-1">
                          {item.metrics.map((metric) => (
                            <span
                              key={`${item.id}-${metric.label}`}
                              className="inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-[11px]"
                              style={{
                                backgroundColor: 'var(--bg-primary)',
                                borderColor: 'var(--border-subtle)',
                                color: 'var(--text-secondary)',
                              }}
                            >
                              <span style={{ color: 'var(--text-muted)' }}>
                                {metric.label}:
                              </span>
                              <span
                                className="font-medium"
                                style={{ color: 'var(--text-primary)' }}
                              >
                                {metric.value}
                              </span>
                            </span>
                          ))}
                        </div>
                      ) : null}

                      {hasStats ? (
                        <div className="flex flex-wrap items-center gap-2 mr-1">
                          {stats.commits ? (
                            <span
                              className="inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-[11px]"
                              style={{
                                backgroundColor: 'var(--bg-primary)',
                                borderColor: 'var(--border-subtle)',
                                color: 'var(--text-secondary)',
                              }}
                            >
                              <GitCommit className="w-3 h-3" aria-hidden="true" />
                              {stats.commits}
                            </span>
                          ) : null}
                          {stats.files ? (
                            <span
                              className="inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-[11px]"
                              style={{
                                backgroundColor: 'var(--bg-primary)',
                                borderColor: 'var(--border-subtle)',
                                color: 'var(--text-secondary)',
                              }}
                            >
                              <FileCode className="w-3 h-3" aria-hidden="true" />
                              {stats.files}
                            </span>
                          ) : null}
                          {stats.diff ? (
                            <span
                              className="rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-400"
                              style={{
                                backgroundColor: 'var(--bg-primary)',
                                borderColor: 'var(--border-subtle)',
                              }}
                            >
                              {stats.diff}
                            </span>
                          ) : null}
                        </div>
                      ) : null}

                      {item.technologies?.map((tech) => (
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
                    </div>

                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors hover:border-[var(--border-strong)]"
                      style={{
                        backgroundColor: 'var(--bg-surface-elevated)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      <span>Ver no GitHub</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div
            className="rounded-xl border p-8 text-center"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              Nenhuma contribuição externa listada no momento.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
