import { useEffect, useMemo, useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { OpenSource } from './components/OpenSource';
import { Projects } from './components/Projects';
import { TechStack } from './components/TechStack';
import { Timeline } from './components/Timeline';
import { GITHUB_FALLBACK_DATA } from './data/githubFallback';
import { OPEN_SOURCE_CONTRIBUTIONS } from './data/openSource';
import { PROFILE_DATA } from './data/profile';
import { PROJECTS_DATA } from './data/projects';
import { SKILL_CATEGORIES } from './data/skills';
import { TIMELINE_ENTRIES } from './data/timeline';
import { useTheme } from './hooks/useTheme';
import {
  fetchGitHubPortfolioData,
  getCachedGitHubPortfolioData,
} from './services/github';
import type { GitHubSyncResult, OpenSourceContribution } from './types/portfolio';

function getInitialGitHubState(): GitHubSyncResult {
  const cached = getCachedGitHubPortfolioData();
  if (cached) {
    return cached;
  }

  return {
    profile: GITHUB_FALLBACK_DATA.profile,
    repos: GITHUB_FALLBACK_DATA.repos,
    contributions: GITHUB_FALLBACK_DATA.contributions,
    source: 'fallback',
    lastSyncedAt: GITHUB_FALLBACK_DATA.lastSyncedAt,
  };
}

function normalizeContributionUrl(url: string): string {
  return url.trim().replace(/\/+$/, '').toLowerCase();
}

function mergeOpenSourceContributions(
  curated: OpenSourceContribution[],
  synced: OpenSourceContribution[],
): OpenSourceContribution[] {
  const merged = [...curated];
  const seenUrls = new Set(
    curated.map((item) => normalizeContributionUrl(item.url)),
  );

  for (const item of synced) {
    const normalizedUrl = normalizeContributionUrl(item.url);
    if (!seenUrls.has(normalizedUrl)) {
      merged.push(item);
      seenUrls.add(normalizedUrl);
    }
  }

  return merged;
}

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [githubData, setGithubData] = useState<GitHubSyncResult>(
    getInitialGitHubState,
  );

  useEffect(() => {
    const controller = new AbortController();

    void fetchGitHubPortfolioData({ signal: controller.signal }).then(
      (result) => {
        if (!controller.signal.aborted) {
          setGithubData(result);
        }
      },
    );

    return () => {
      controller.abort();
    };
  }, []);

  const contributions = useMemo(
    () =>
      mergeOpenSourceContributions(
        OPEN_SOURCE_CONTRIBUTIONS,
        githubData.contributions,
      ),
    [githubData.contributions],
  );

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        backgroundColor: 'var(--bg-primary)',
        color: 'var(--text-primary)',
      }}
    >
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:shadow-lg"
        style={{
          backgroundColor: 'var(--accent-primary)',
          color: '#FFFFFF',
        }}
      >
        Ir para o conteúdo principal
      </a>

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main id="conteudo-principal" className="flex-1">
        <Hero
          profile={PROFILE_DATA}
          githubProfile={githubData.profile}
          repos={githubData.repos}
          syncSource={githubData.source}
          lastSyncedAt={githubData.lastSyncedAt}
        />

        <About profile={PROFILE_DATA} />

        <TechStack categories={SKILL_CATEGORIES} />

        <Projects
          projects={PROJECTS_DATA}
          githubRepos={githubData.repos}
          githubUsername={PROFILE_DATA.githubUsername}
        />

        <OpenSource
          contributions={contributions}
          githubUsername={PROFILE_DATA.githubUsername}
        />

        <Timeline
          entries={TIMELINE_ENTRIES}
          educationSummary="Graduação em Engenharia de Software pela Estácio de Sá (em andamento), aplicada continuamente em projetos backend Python e contribuições open source."
        />

        <Contact profile={PROFILE_DATA} />
      </main>

      <Footer
        profile={PROFILE_DATA}
        syncSource={githubData.source}
        lastSyncedAt={githubData.lastSyncedAt}
      />
    </div>
  );
}

export default App;
