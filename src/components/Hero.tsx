import { ArrowDown, ArrowUpRight, GitBranch, MapPin, Star, Terminal } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import type {
  GitHubProfileSummary,
  GitHubRepoSummary,
  GitHubSyncSource,
  ProfileData,
} from '../types/portfolio';

export interface HeroProps {
  profile: ProfileData;
  githubProfile: GitHubProfileSummary;
  repos: GitHubRepoSummary[];
  syncSource: GitHubSyncSource;
  lastSyncedAt?: string | null;
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

const SYNC_SOURCE_META: Record<
  GitHubSyncSource,
  { label: string; description: string }
> = {
  live: {
    label: 'api:live',
    description: 'GitHub API em tempo real',
  },
  cache: {
    label: 'api:cache',
    description: 'Cache local (30 min)',
  },
  fallback: {
    label: 'snapshot:local',
    description: 'Snapshot verificado',
  },
};

function formatShortDate(iso: string | null | undefined): string {
  if (!iso) {
    return '—';
  }
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return '—';
  }
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export function Hero({
  profile,
  githubProfile,
  repos,
  syncSource,
  lastSyncedAt,
}: HeroProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>({
    threshold: 0.05,
    rootMargin: '0px',
  });

  const githubLink =
    profile.links.find((link) => link.kind === 'github')?.url ||
    githubProfile.htmlUrl ||
    `https://github.com/${profile.githubUsername}`;

  const linkedinLink = profile.links.find(
    (link) => link.kind === 'linkedin',
  )?.url;

  const originalRepos = repos.filter(
    (repo) =>
      !repo.fork &&
      repo.name.toLowerCase() !== githubProfile.login.toLowerCase(),
  );

  const totalStars = repos.reduce((sum, repo) => sum + repo.stars, 0);

  const languageTotals = new Map<string, number>();
  for (const repo of originalRepos) {
    const entries = Object.entries(repo.languages ?? {});
    if (entries.length > 0) {
      for (const [lang, bytes] of entries) {
        languageTotals.set(lang, (languageTotals.get(lang) ?? 0) + bytes);
      }
    } else if (repo.language) {
      languageTotals.set(
        repo.language,
        (languageTotals.get(repo.language) ?? 0) + 1,
      );
    }
  }

  const topLanguages = Array.from(languageTotals.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([lang]) => lang);

  const latestPushedIso = originalRepos.reduce<string | null>(
    (latest, repo) => {
      if (!repo.pushedAt) {
        return latest;
      }
      if (!latest || new Date(repo.pushedAt) > new Date(latest)) {
        return repo.pushedAt;
      }
      return latest;
    },
    null,
  );

  const syncMeta = SYNC_SOURCE_META[syncSource];

  return (
    <section
      id="top"
      ref={ref}
      aria-labelledby="hero-headline"
      className="relative overflow-hidden border-b border-[var(--border-subtle)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-45"
        style={{
          backgroundImage:
            'radial-gradient(circle at 18% 12%, var(--accent-soft), transparent 44%)',
        }}
      />

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div
            className={`reveal lg:col-span-7 ${
              isVisible ? 'reveal-visible' : ''
            }`}
          >
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]">
                {profile.availability.available && (
                  <span
                    aria-hidden="true"
                    className="relative flex h-2 w-2 items-center justify-center"
                  >
                    <span className="h-2 w-2 rounded-full bg-[var(--status-available)]" />
                  </span>
                )}
                <span>{profile.availability.label}</span>
              </div>

              {profile.location && (
                <div className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{profile.location}</span>
                </div>
              )}
            </div>

            <p className="mb-3 font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)] sm:text-sm">
              {profile.name} · {profile.role}
            </p>

            <h1
              id="hero-headline"
              className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]"
            >
              Construindo soluções através de código.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {profile.heroSummary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projetos"
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[var(--accent-hover)]"
              >
                <span>Explorar projetos</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-elevated)]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-[var(--text-muted)]"
                  aria-hidden="true"
                />
              </a>

              {linkedinLink && (
                <a
                  href={linkedinLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-elevated)]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-[var(--text-muted)]"
                    aria-hidden="true"
                  />
                </a>
              )}
            </div>
          </div>

          <div
            className={`reveal reveal-delay-1 lg:col-span-5 ${
              isVisible ? 'reveal-visible' : ''
            }`}
          >
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-sm">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-4 py-3">
                <div className="flex items-center gap-2">
                  <Terminal
                    className="h-3.5 w-3.5 text-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs text-[var(--text-secondary)]">
                    GET /users/{githubProfile.login}
                  </span>
                </div>
                <span
                  title={syncMeta.description}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                >
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${
                      syncSource === 'live'
                        ? 'bg-[var(--status-available)]'
                        : 'bg-[var(--accent-primary)]'
                    }`}
                  />
                  {syncMeta.label}
                </span>
              </div>

              <div className="space-y-4 p-4 sm:p-5">
                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3">
                    <p className="font-mono text-[11px] text-[var(--text-muted)]">
                      repos_públicos
                    </p>
                    <p className="mt-1 font-mono text-lg font-semibold text-[var(--text-primary)]">
                      {githubProfile.publicRepos}
                    </p>
                  </div>

                  <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3">
                    <p className="flex items-center gap-1 font-mono text-[11px] text-[var(--text-muted)]">
                      <Star className="h-3 w-3" aria-hidden="true" />
                      <span>stars</span>
                    </p>
                    <p className="mt-1 font-mono text-lg font-semibold text-[var(--text-primary)]">
                      {totalStars}
                    </p>
                  </div>

                  <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3">
                    <p className="font-mono text-[11px] text-[var(--text-muted)]">
                      followers
                    </p>
                    <p className="mt-1 font-mono text-lg font-semibold text-[var(--text-primary)]">
                      {githubProfile.followers}
                    </p>
                  </div>
                </div>

                <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3.5 font-mono text-xs leading-relaxed">
                  <div className="flex items-center justify-between text-[var(--text-secondary)]">
                    <span className="text-[var(--text-muted)]">focus</span>
                    <span className="text-[var(--text-primary)]">
                      Backend · Python · APIs
                    </span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[var(--text-secondary)]">
                    <span className="text-[var(--text-muted)]">
                      author_repos
                    </span>
                    <span className="text-[var(--text-primary)]">
                      {originalRepos.length} verificados
                    </span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[var(--text-secondary)]">
                    <span className="text-[var(--text-muted)]">
                      last_push
                    </span>
                    <span className="text-[var(--text-primary)]">
                      {formatShortDate(latestPushedIso)}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[var(--text-secondary)]">
                    <span className="text-[var(--text-muted)]">synced</span>
                    <span className="text-[var(--text-primary)]">
                      {formatShortDate(lastSyncedAt ?? githubProfile.updatedAt)}
                    </span>
                  </div>
                </div>

                {topLanguages.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                    <span className="mr-1 inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-muted)]">
                      <GitBranch className="h-3 w-3" aria-hidden="true" />
                      langs:
                    </span>
                    {topLanguages.map((language) => (
                      <span
                        key={language}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                      >
                        {language}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
