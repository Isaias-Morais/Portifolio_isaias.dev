/**
 * Core TypeScript contracts for Isaías Morais's developer portfolio.
 */

/** Supported color themes for the application UI. */
export type ThemeMode = 'dark' | 'light';

/** Social or external contact link displayed in profile and footer sections. */
export interface ProfileContactLink {
  /** Human-readable platform label (e.g., "GitHub", "LinkedIn", "E-mail"). */
  label: string;
  /** Destination URL or mailto: link. */
  url: string;
  /** Handle or display value (e.g., "@Isaias-Morais"). */
  handle?: string;
  /** Optional semantic kind for icon mapping. */
  kind: 'github' | 'linkedin' | 'email' | 'website' | 'other';
}

/** Key metric or engineering focus highlight shown in hero/about sections. */
export interface ProfileHighlight {
  /** Short title or metric value. */
  label: string;
  /** Supporting context description. */
  description: string;
}

/** Complete profile configuration for hero, about, and contact sections. */
export interface ProfileData {
  /** Full name displayed in hero and metadata. */
  name: string;
  /** Primary professional role/headline. */
  role: string;
  /** Concise value proposition shown below the role. */
  headline: string;
  /** Short introductory paragraph for the Hero section. */
  heroSummary: string;
  /** Detailed engineering bio paragraphs for the About section. */
  aboutParagraphs: string[];
  /** Geographic location string (e.g., "Brasil"). */
  location: string;
  /** Availability status for opportunities. */
  availability: {
    available: boolean;
    label: string;
  };
  /** GitHub username used for live public API synchronization. */
  githubUsername: string;
  /** Primary contact email address. */
  email: string;
  /** Ordered list of public social and contact links. */
  links: ProfileContactLink[];
  /** Engineering pillars or focus highlights. */
  highlights: ProfileHighlight[];
  /** Core engineering principles or working approach bullets. */
  principles?: string[];
}

/** Individual technical skill within a category. */
export interface SkillItem {
  /** Technology, framework, or concept name. */
  name: string;
  /** Optional proficiency or usage tier. */
  level?: 'core' | 'proficient' | 'familiar';
  /** Short context on how the skill is applied in production/projects. */
  context?: string;
}

/** Grouped set of skills displayed in the Stack & Skills section. */
export interface SkillCategory {
  /** Stable identifier for React keys and filtering. */
  id: string;
  /** Category heading (e.g., "Backend & APIs"). */
  title: string;
  /** Brief description of the category's focus. */
  description: string;
  /** Optional icon identifier mapped in UI components. */
  icon?: 'server' | 'database' | 'bot' | 'terminal' | 'layers' | 'wrench';
  /** Skills belonging to this category. */
  items: SkillItem[];
}

/** Visual illustration variant rendered inside project cards and case studies. */
export type ProjectIllustrationType =
  | 'api-architecture'
  | 'automation-agent'
  | 'ai-assistant'
  | 'delivery-platform'
  | 'presence-pwa'
  | 'cli-tooling'
  | 'data-pipeline';

/** Single architectural layer inside a project's system design breakdown. */
export interface ProjectArchitectureLayer {
  /** Layer name (e.g., "API Layer", "Domain / Services", "Persistence"). */
  name: string;
  /** Concise explanation of what this layer owns. */
  responsibility: string;
  /** Technologies/modules used within this layer. */
  technologies: string[];
}

/** Structured architectural overview for the case study modal. */
export interface ProjectArchitecture {
  /** High-level summary of how components interact end-to-end. */
  description: string;
  /** Ordered architectural layers or modules. */
  layers: ProjectArchitectureLayer[];
  /** Optional ASCII or flow notation representing request/data flow. */
  dataFlow?: string;
}

/** External link attached to a project card or case study modal. */
export interface ProjectLink {
  /** Button/anchor label (e.g., "Repositório", "Demo ao vivo"). */
  label: string;
  /** Target HTTPS URL. */
  url: string;
  /** Link classification for icon and styling. */
  kind: 'github' | 'demo' | 'docs' | 'other';
}

/** Optional factual metric or status badge displayed on a project. */
export interface ProjectMetric {
  label: string;
  value: string;
}

/**
 * Complete case study record for a featured or secondary project.
 * Includes the 8 structured modal sections:
 * problem, objective, architecture, technologies, features, challenges, learnings, links.
 */
export interface ProjectCaseStudy {
  /** Unique slug/identifier. */
  id: string;
  /** Project display title. */
  title: string;
  /** Short technical subtitle (e.g., "API RESTful para gestão logística"). */
  subtitle: string;
  /** Card summary copy (1-2 sentences). */
  shortDescription: string;
  /** Optional GitHub repository name (for matching live GitHub metadata). */
  repoName?: string;
  /** High-level project domain label. */
  category: string;
  /** Current lifecycle status. */
  status: 'active' | 'completed' | 'archived' | 'in-progress';
  /** Whether the project is highlighted as a primary case study. */
  featured: boolean;
  /** Illustration key used for the architectural preview graphic. */
  illustration: ProjectIllustrationType;
  /** Optional year or period string. */
  year?: string;
  /** Optional concise metrics or highlights shown on the card. */
  metrics?: ProjectMetric[];

  // --- 8 structured Case Study Modal topics ---
  /** 1. Problem statement and context that motivated the project. */
  problem: string;
  /** 2. Concrete engineering and product objective. */
  objective: string;
  /** 3. System architecture description and layered breakdown. */
  architecture: ProjectArchitecture;
  /** 4. Stack and key technologies/libraries used. */
  technologies: string[];
  /** 5. Implemented features confirmed in the codebase. */
  features: string[];
  /** 6. Technical challenges encountered and how they were addressed. */
  challenges: string[];
  /** 7. Key engineering takeaways and lessons learned. */
  learnings: string[];
  /** 8. Repository, demo, and documentation links. */
  links: ProjectLink[];
}

/** Verified open-source contribution in an external repository or upstream project. */
export interface OpenSourceContribution {
  /** Unique identifier for the contribution item. */
  id: string;
  /** Full repository name ("owner/repo"). */
  repository: string;
  /** URL to the repository. */
  repositoryUrl: string;
  /** Contribution classification. */
  type:
    | 'pull-request'
    | 'issue'
    | 'fork-contribution'
    | 'collaborative-project'
    | 'review'
    | 'commit';
  /** Title or short headline of the contribution. */
  title: string;
  /** Concise summary of what was contributed and why. */
  summary: string;
  /** Optional detailed technical highlights rendered as bullets. */
  highlights?: string[];
  /** Optional concise metrics or audit indicators displayed on the card. */
  metrics?: ProjectMetric[];
  /** Current state of the contribution. */
  status: 'merged' | 'open' | 'closed' | 'active';
  /** Direct link to the PR, issue, commit, or fork comparison. */
  url: string;
  /** ISO date or formatted period string. */
  date: string;
  /** Relevant stack tags. */
  technologies?: string[];
}

/** Chronological entry for the experience, projects, and education timeline. */
export interface TimelineEntry {
  /** Unique entry identifier. */
  id: string;
  /** Time period label (e.g., "2025 — Atual"). */
  period: string;
  /** Entry title or role. */
  title: string;
  /** Organization, institution, or project context. */
  organization?: string;
  /** Classification badge for visual differentiation. */
  kind: 'experience' | 'education' | 'project' | 'collaboration' | 'milestone';
  /** Concise description of responsibilities or milestones. */
  description: string;
  /** Key bullet highlights. */
  highlights?: string[];
  /** Relevant technologies applied during this period. */
  technologies?: string[];
}

/** Normalized GitHub user profile summary returned by the GitHub sync service. */
export interface GitHubProfileSummary {
  login: string;
  name: string;
  bio: string | null;
  avatarUrl: string;
  htmlUrl: string;
  blog: string | null;
  location: string | null;
  email: string | null;
  publicRepos: number;
  followers: number;
  following: number;
  createdAt: string;
  updatedAt: string;
}

/** Normalized GitHub repository summary returned by the GitHub sync service. */
export interface GitHubRepoSummary {
  id: number;
  name: string;
  fullName: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  languages: Record<string, number>;
  stars: number;
  forks: number;
  topics: string[];
  fork: boolean;
  archived: boolean;
  defaultBranch: string;
  createdAt: string;
  updatedAt: string;
  pushedAt: string;
}

/** Origin of the data returned by the GitHub synchronization layer. */
export type GitHubSyncSource = 'live' | 'cache' | 'fallback';

/** Unified payload returned by `fetchGitHubPortfolioData`. */
export interface GitHubSyncResult {
  profile: GitHubProfileSummary;
  repos: GitHubRepoSummary[];
  contributions: OpenSourceContribution[];
  source: GitHubSyncSource;
  lastSyncedAt: string | null;
  rateLimited?: boolean;
  errorMessage?: string;
}
