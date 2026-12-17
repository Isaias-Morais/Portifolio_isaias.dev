import { ArrowUp, ArrowUpRight, Database } from 'lucide-react';
import type { GitHubSyncSource, ProfileData } from '../types/portfolio';

export interface FooterProps {
  profile: ProfileData;
  syncSource: GitHubSyncSource;
  lastSyncedAt?: string | null;
}

const QUICK_LINKS = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#stack', label: 'Stack' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#open-source', label: 'Open Source' },
  { href: '#formacao', label: 'Formação' },
  { href: '#contato', label: 'Contato' },
];

const SOURCE_LABELS: Record<GitHubSyncSource, string> = {
  live: 'GitHub API (live)',
  cache: 'GitHub API (cache)',
  fallback: 'Snapshot local (fallback)',
};

function formatSyncTimestamp(iso: string | null | undefined): string | null {
  if (!iso) {
    return null;
  }
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return null;
  }
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function Footer({ profile, syncSource, lastSyncedAt }: FooterProps) {
  const githubLink =
    profile.links.find((link) => link.kind === 'github')?.url ||
    `https://github.com/${profile.githubUsername}`;

  const linkedinLink = profile.links.find(
    (link) => link.kind === 'linkedin',
  )?.url;

  const formattedSyncTime = formatSyncTimestamp(lastSyncedAt);

  const handleScrollToTop = () => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <footer className="bg-[var(--bg-primary)] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 border-b border-[var(--border-subtle)] pb-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <a
              href="#top"
              className="inline-flex items-center gap-2 font-mono text-sm font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent-primary)]"
            >
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 rounded-full bg-[var(--accent-primary)]"
              />
              <span>isaias.dev</span>
            </a>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              {profile.name} · {profile.role}
            </p>
          </div>

          <nav
            aria-label="Links rápidos do rodapé"
            className="flex flex-wrap gap-x-5 gap-y-2"
          >
            {QUICK_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            {linkedinLink && (
              <a
                href={linkedinLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-[var(--text-secondary)]">
              <Database
                className="h-3 w-3 text-[var(--accent-primary)]"
                aria-hidden="true"
              />
              <span>Dados GitHub: {SOURCE_LABELS[syncSource]}</span>
            </span>

            {formattedSyncTime && (
              <span>Atualizado em {formattedSyncTime}</span>
            )}
          </div>

          <button
            type="button"
            onClick={handleScrollToTop}
            className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Voltar ao topo</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
