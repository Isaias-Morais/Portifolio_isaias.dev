import { useMemo, useState } from 'react';
import { ExternalLink, FolderGit2, Star } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import type { GitHubRepoSummary, ProjectCaseStudy } from '../types/portfolio';
import { FormattedDate, GitHubIcon, ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';

export interface ProjectsProps {
  projects: ProjectCaseStudy[];
  githubRepos?: GitHubRepoSummary[];
  githubUsername?: string;
}

const ALL_FILTER = 'Todos';
const MAX_FILTER_TAGS = 10;

export function Projects({
  projects,
  githubRepos = [],
  githubUsername = 'Isaias-Morais',
}: ProjectsProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();
  const [activeTech, setActiveTech] = useState<string>(ALL_FILTER);
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(
    null,
  );

  // Index GitHub repos by lowercase name for O(1) lookup per project card/modal.
  const reposByName = useMemo(() => {
    const map = new Map<string, GitHubRepoSummary>();
    for (const repo of githubRepos) {
      map.set(repo.name.toLowerCase(), repo);
    }
    return map;
  }, [githubRepos]);

  // Build ordered list of main technologies across curated projects.
  const filterOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const project of projects) {
      for (const tech of project.technologies) {
        counts.set(tech, (counts.get(tech) ?? 0) + 1);
      }
    }

    const sortedTechs = Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'pt-BR'))
      .slice(0, MAX_FILTER_TAGS)
      .map(([tech]) => tech);

    return [ALL_FILTER, ...sortedTechs];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeTech === ALL_FILTER) {
      return projects;
    }
    return projects.filter((project) => project.technologies.includes(activeTech));
  }, [projects, activeTech]);

  // Extra public authorial repositories not present in the curated case studies
  // (excluding forks and the GitHub profile README repository).
  const extraPublicRepos = useMemo(() => {
    const featuredNames = new Set(
      projects
        .map((project) => project.repoName?.toLowerCase())
        .filter((name): name is string => Boolean(name)),
    );
    const profileRepoName = githubUsername.toLowerCase();

    return githubRepos.filter((repo) => {
      const normalized = repo.name.toLowerCase();
      return (
        !repo.fork &&
        normalized !== profileRepoName &&
        !featuredNames.has(normalized)
      );
    });
  }, [githubRepos, githubUsername, projects]);

  const selectedGithubRepo = selectedProject?.repoName
    ? reposByName.get(selectedProject.repoName.toLowerCase())
    : undefined;

  return (
    <section
      id="projetos"
      ref={ref}
      aria-labelledby="projects-heading"
      className={`reveal py-20 sm:py-24 px-4 sm:px-6 ${
        isVisible ? 'reveal-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-10 max-w-2xl">
          <span
            className="inline-block font-mono text-xs uppercase tracking-widest mb-2"
            style={{ color: 'var(--accent-primary)' }}
          >
            // Projetos autorais
          </span>
          <h2
            id="projects-heading"
            className="text-2xl sm:text-3xl font-bold tracking-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            Sistemas e automações em destaque
          </h2>
          <p
            className="mt-3 text-sm sm:text-base leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            Estudos de caso com arquitetura detalhada, decisões técnicas e links
            verificados de código e documentação.
          </p>
        </div>

        {/* Interactive Technology Filter & Visible Counter */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filtrar projetos por tecnologia"
          >
            {filterOptions.map((tech) => {
              const isSelected = activeTech === tech;
              return (
                <button
                  key={tech}
                  type="button"
                  onClick={() => setActiveTech(tech)}
                  aria-pressed={isSelected}
                  className="rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition-colors cursor-pointer"
                  style={{
                    backgroundColor: isSelected
                      ? 'var(--accent-soft)'
                      : 'var(--bg-surface)',
                    borderColor: isSelected
                      ? 'var(--accent-primary)'
                      : 'var(--border-subtle)',
                    color: isSelected
                      ? 'var(--accent-primary)'
                      : 'var(--text-secondary)',
                  }}
                >
                  {tech}
                </button>
              );
            })}
          </div>

          <p
            className="font-mono text-xs shrink-0"
            style={{ color: 'var(--text-muted)' }}
            aria-live="polite"
          >
            Exibindo{' '}
            <span style={{ color: 'var(--text-primary)' }}>
              {filteredProjects.length}
            </span>{' '}
            de {projects.length}{' '}
            {projects.length === 1 ? 'projeto' : 'projetos'}
          </p>
        </div>

        {/* Curated Projects Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((project, index) => {
              const matchedRepo = project.repoName
                ? reposByName.get(project.repoName.toLowerCase())
                : undefined;

              return (
                <ProjectCard
                  key={project.id}
                  project={project}
                  githubRepo={matchedRepo}
                  onSelect={setSelectedProject}
                  index={index}
                />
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
            <p className="text-sm mb-3" style={{ color: 'var(--text-secondary)' }}>
              Nenhum projeto encontrado com a tecnologia{' '}
              <span className="font-mono" style={{ color: 'var(--text-primary)' }}>
                {activeTech}
              </span>
              .
            </p>
            <button
              type="button"
              onClick={() => setActiveTech(ALL_FILTER)}
              className="rounded-lg border px-3 py-1.5 font-mono text-xs font-medium cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface-elevated)',
                borderColor: 'var(--border-strong)',
                color: 'var(--text-primary)',
              }}
            >
              Limpar filtro
            </button>
          </div>
        )}

        {/* Discreet Subsection for Extra Public Authorial GitHub Repositories */}
        {extraPublicRepos.length > 0 ? (
          <div
            className="mt-14 pt-10 border-t"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <div className="mb-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <FolderGit2
                  className="w-4 h-4"
                  style={{ color: 'var(--text-muted)' }}
                  aria-hidden="true"
                />
                <h3
                  className="text-sm font-semibold tracking-tight"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Outros repositórios públicos
                </h3>
              </div>
              <span
                className="font-mono text-xs"
                style={{ color: 'var(--text-muted)' }}
              >
                Sincronizado via GitHub
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {extraPublicRepos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-xl border p-4 transition-colors hover:border-[var(--border-strong)]"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <div>
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <span
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold truncate group-hover:text-[var(--accent-primary)] transition-colors"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        <GitHubIcon className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{repo.name}</span>
                      </span>
                      <ExternalLink
                        className="w-3.5 h-3.5 shrink-0"
                        style={{ color: 'var(--text-muted)' }}
                        aria-hidden="true"
                      />
                    </div>
                    <p
                      className="text-xs leading-relaxed line-clamp-2"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {repo.description || 'Repositório público no GitHub.'}
                    </p>
                  </div>

                  <div
                    className="mt-3 flex flex-wrap items-center gap-3 font-mono text-[11px]"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {repo.language ? <span>{repo.language}</span> : null}
                    <span className="inline-flex items-center gap-1">
                      <Star className="w-3 h-3" aria-hidden="true" />
                      {repo.stars}
                    </span>
                    <span>
                      <FormattedDate isoDate={repo.pushedAt || repo.updatedAt} />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        ) : null}
      </div>

      {/* Case Study Detail Modal */}
      <ProjectModal
        project={selectedProject}
        githubRepo={selectedGithubRepo}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
