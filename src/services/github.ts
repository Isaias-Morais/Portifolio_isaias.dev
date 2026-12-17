import { GITHUB_FALLBACK_DATA } from '../data/githubFallback';
import type {
  GitHubProfileSummary,
  GitHubRepoSummary,
  GitHubSyncResult,
  OpenSourceContribution,
} from '../types/portfolio';

export const GITHUB_USERNAME = 'Isaias-Morais';
export const GITHUB_CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes

const GITHUB_API_BASE = 'https://api.github.com';
const CACHE_STORAGE_KEY = `portfolio-github-cache:${GITHUB_USERNAME}`;

interface CachedGitHubPayload {
  cachedAt: number;
  data: {
    profile: GitHubProfileSummary;
    repos: GitHubRepoSummary[];
    contributions: OpenSourceContribution[];
    lastSyncedAt: string | null;
  };
}

interface RawGitHubUser {
  login: string;
  name: string | null;
  bio: string | null;
  avatar_url: string;
  html_url: string;
  blog: string | null;
  location: string | null;
  email: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
  updated_at: string;
}

interface RawGitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics?: string[];
  fork: boolean;
  archived: boolean;
  default_branch: string;
  created_at: string;
  updated_at: string;
  pushed_at: string;
}

interface RawGitHubSearchIssue {
  id: number;
  title: string;
  html_url: string;
  state: 'open' | 'closed';
  created_at: string;
  repository_url: string;
  pull_request?: {
    url: string;
    merged_at?: string | null;
  };
}

interface RawGitHubSearchResponse {
  items?: RawGitHubSearchIssue[];
}

class GitHubApiError extends Error {
  readonly status: number;
  readonly isRateLimit: boolean;

  constructor(message: string, status: number, isRateLimit: boolean) {
    super(message);
    this.name = 'GitHubApiError';
    this.status = status;
    this.isRateLimit = isRateLimit;
  }
}

async function fetchGitHubJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, {
    method: 'GET',
    headers: {
      Accept: 'application/vnd.github+json',
    },
    signal,
  });

  if (!response.ok) {
    const remaining = response.headers.get('x-ratelimit-remaining');
    const isRateLimit =
      response.status === 429 ||
      (response.status === 403 && (remaining === '0' || remaining === null));

    throw new GitHubApiError(
      isRateLimit
        ? `GitHub API rate limit exceeded (HTTP ${response.status}).`
        : `GitHub API request failed with HTTP ${response.status}.`,
      response.status,
      isRateLimit,
    );
  }

  return (await response.json()) as T;
}

function normalizeProfile(raw: RawGitHubUser): GitHubProfileSummary {
  const fallback = GITHUB_FALLBACK_DATA.profile;
  return {
    login: raw.login || fallback.login,
    name: raw.name?.trim() || fallback.name,
    bio: raw.bio?.trim() || fallback.bio,
    avatarUrl: raw.avatar_url || fallback.avatarUrl,
    htmlUrl: raw.html_url || fallback.htmlUrl,
    blog: raw.blog?.trim() || fallback.blog,
    location: raw.location?.trim() || fallback.location,
    email: raw.email?.trim() || fallback.email,
    publicRepos: typeof raw.public_repos === 'number' ? raw.public_repos : fallback.publicRepos,
    followers: typeof raw.followers === 'number' ? raw.followers : fallback.followers,
    following: typeof raw.following === 'number' ? raw.following : fallback.following,
    createdAt: raw.created_at || fallback.createdAt,
    updatedAt: raw.updated_at || fallback.updatedAt,
  };
}

function mergeReposWithFallback(
  liveRepos: RawGitHubRepo[],
  fallbackRepos: GitHubRepoSummary[],
): GitHubRepoSummary[] {
  const fallbackByName = new Map(
    fallbackRepos.map((repo) => [repo.name.toLowerCase(), repo]),
  );

  const merged = liveRepos.map((raw): GitHubRepoSummary => {
    const fallback = fallbackByName.get(raw.name.toLowerCase());
    return {
      id: raw.id,
      name: raw.name,
      fullName: raw.full_name,
      description: raw.description?.trim() || fallback?.description || null,
      htmlUrl: raw.html_url,
      homepage: raw.homepage?.trim() || fallback?.homepage || null,
      language: raw.language || fallback?.language || null,
      languages: fallback?.languages ?? (raw.language ? { [raw.language]: 1 } : {}),
      stars: raw.stargazers_count,
      forks: raw.forks_count,
      topics: raw.topics && raw.topics.length > 0 ? raw.topics : (fallback?.topics ?? []),
      fork: raw.fork,
      archived: raw.archived,
      defaultBranch: raw.default_branch,
      createdAt: raw.created_at,
      updatedAt: raw.updated_at,
      pushedAt: raw.pushed_at,
    };
  });

  const liveNames = new Set(merged.map((repo) => repo.name.toLowerCase()));
  for (const fallbackRepo of fallbackRepos) {
    if (!liveNames.has(fallbackRepo.name.toLowerCase())) {
      merged.push(fallbackRepo);
    }
  }

  return merged;
}

function extractRepoFullName(repositoryUrl: string): string {
  const prefix = 'https://api.github.com/repos/';
  if (repositoryUrl.startsWith(prefix)) {
    return repositoryUrl.slice(prefix.length);
  }
  return repositoryUrl;
}

function normalizeSearchContributions(
  items: RawGitHubSearchIssue[],
): OpenSourceContribution[] {
  return items.map((item): OpenSourceContribution => {
    const repoName = extractRepoFullName(item.repository_url);
    const isPr = Boolean(item.pull_request);
    const isMerged = Boolean(item.pull_request?.merged_at);

    return {
      id: `gh-search-${item.id}`,
      repository: repoName,
      repositoryUrl: `https://github.com/${repoName}`,
      type: isPr ? 'pull-request' : 'issue',
      title: item.title,
      summary: isPr
        ? `Pull request em ${repoName}`
        : `Issue aberta em ${repoName}`,
      status: isMerged ? 'merged' : item.state,
      url: item.html_url,
      date: item.created_at,
    };
  });
}

function mergeContributionsWithFallback(
  liveItems: OpenSourceContribution[],
  fallbackItems: OpenSourceContribution[],
): OpenSourceContribution[] {
  const merged = [...fallbackItems];
  const existingUrls = new Set(fallbackItems.map((item) => item.url.toLowerCase()));

  for (const item of liveItems) {
    if (!existingUrls.has(item.url.toLowerCase())) {
      merged.push(item);
      existingUrls.add(item.url.toLowerCase());
    }
  }

  return merged;
}

function readCacheEntry(): CachedGitHubPayload | null {
  if (typeof window === 'undefined') {
    return null;
  }

  try {
    const raw = window.localStorage.getItem(CACHE_STORAGE_KEY);
    if (!raw) {
      return null;
    }

    const parsed = JSON.parse(raw) as CachedGitHubPayload;
    if (
      typeof parsed?.cachedAt !== 'number' ||
      !parsed.data?.profile ||
      !Array.isArray(parsed.data?.repos)
    ) {
      return null;
    }

    if (Date.now() - parsed.cachedAt > GITHUB_CACHE_TTL_MS) {
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}

function writeCacheEntry(data: CachedGitHubPayload['data']): void {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    const payload: CachedGitHubPayload = {
      cachedAt: Date.now(),
      data,
    };
    window.localStorage.setItem(CACHE_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota or private mode errors.
  }
}

/**
 * Returns valid cached GitHub portfolio data if available within the 30-minute TTL.
 */
export function getCachedGitHubPortfolioData(): GitHubSyncResult | null {
  const cached = readCacheEntry();
  if (!cached) {
    return null;
  }

  return {
    ...cached.data,
    source: 'cache',
  };
}

/**
 * Clears any persisted GitHub API cache in localStorage.
 */
export function clearGitHubPortfolioCache(): void {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    window.localStorage.removeItem(CACHE_STORAGE_KEY);
  } catch {
    // Ignore storage removal errors.
  }
}

export interface FetchGitHubOptions {
  /** Bypass the 30-minute localStorage cache and query the GitHub API directly. */
  forceRefresh?: boolean;
  /** Optional AbortSignal for request cancellation on unmount. */
  signal?: AbortSignal;
}

/**
 * Fetches public GitHub profile, repositories, and external contributions for
 * `Isaias-Morais` with a 30-minute localStorage cache and safe fallback merging.
 */
export async function fetchGitHubPortfolioData(
  options: FetchGitHubOptions = {},
): Promise<GitHubSyncResult> {
  const { forceRefresh = false, signal } = options;

  if (!forceRefresh) {
    const cached = getCachedGitHubPortfolioData();
    if (cached) {
      return cached;
    }
  }

  try {
    const [rawProfile, rawRepos] = await Promise.all([
      fetchGitHubJson<RawGitHubUser>(
        `${GITHUB_API_BASE}/users/${GITHUB_USERNAME}`,
        signal,
      ),
      fetchGitHubJson<RawGitHubRepo[]>(
        `${GITHUB_API_BASE}/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`,
        signal,
      ),
    ]);

    // Search endpoint has stricter unauthenticated rate limits; treat as best-effort.
    let liveContributions: OpenSourceContribution[] = [];
    try {
      const searchResult = await fetchGitHubJson<RawGitHubSearchResponse>(
        `${GITHUB_API_BASE}/search/issues?q=author:${GITHUB_USERNAME}+-user:${GITHUB_USERNAME}&per_page=30`,
        signal,
      );
      liveContributions = normalizeSearchContributions(searchResult.items ?? []);
    } catch {
      liveContributions = [];
    }

    const syncedAt = new Date().toISOString();
    const normalizedData: CachedGitHubPayload['data'] = {
      profile: normalizeProfile(rawProfile),
      repos: mergeReposWithFallback(rawRepos, GITHUB_FALLBACK_DATA.repos),
      contributions: mergeContributionsWithFallback(
        liveContributions,
        GITHUB_FALLBACK_DATA.contributions,
      ),
      lastSyncedAt: syncedAt,
    };

    writeCacheEntry(normalizedData);

    return {
      ...normalizedData,
      source: 'live',
    };
  } catch (error) {
    const isRateLimit = error instanceof GitHubApiError && error.isRateLimit;
    const errorMessage =
      error instanceof Error ? error.message : 'Unable to sync with GitHub API.';

    return {
      profile: GITHUB_FALLBACK_DATA.profile,
      repos: GITHUB_FALLBACK_DATA.repos,
      contributions: GITHUB_FALLBACK_DATA.contributions,
      source: 'fallback',
      lastSyncedAt: GITHUB_FALLBACK_DATA.lastSyncedAt,
      rateLimited: isRateLimit,
      errorMessage,
    };
  }
}
