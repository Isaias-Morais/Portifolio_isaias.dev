import type {
  GitHubProfileSummary,
  GitHubRepoSummary,
  OpenSourceContribution,
} from '../types/portfolio';

export interface GitHubFallbackBundle {
  profile: GitHubProfileSummary;
  repos: GitHubRepoSummary[];
  contributions: OpenSourceContribution[];
  lastSyncedAt: string | null;
}

/**
 * Verified snapshot of public GitHub API data for `Isaias-Morais`,
 * used when the client is offline or hits unauthenticated rate limits.
 */
export const GITHUB_FALLBACK_DATA: GitHubFallbackBundle = {
  profile: {
    login: 'Isaias-Morais',
    name: 'Isaias Morais',
    bio: 'Estudante de Engenharia de Software\nFoco em Python , Banco de dados e FastApi',
    avatarUrl: 'https://avatars.githubusercontent.com/u/237669754?v=4',
    htmlUrl: 'https://github.com/Isaias-Morais',
    blog: null,
    location: 'Brasil - Rio de janeiro',
    email: null,
    publicRepos: 5,
    followers: 3,
    following: 4,
    createdAt: '2025-10-13T02:14:55Z',
    updatedAt: '2026-11-25T02:20:59Z',
  },
  repos: [
    {
      id: 1497149223,
      name: 'JobsAgent',
      fullName: 'Isaias-Morais/JobsAgent',
      description:
        'Agente autônomo e ultraleve em Python para buscar vagas remotas, avaliar compatibilidade com IA, gerar currículos em PDF (1 página) e notificar no Telegram.',
      htmlUrl: 'https://github.com/Isaias-Morais/JobsAgent',
      homepage: null,
      language: 'Python',
      languages: {
        Python: 129716,
      },
      stars: 0,
      forks: 0,
      topics: [],
      fork: false,
      archived: false,
      defaultBranch: 'master',
      createdAt: '2026-12-15T02:12:12Z',
      updatedAt: '2026-12-15T02:12:53Z',
      pushedAt: '2026-12-15T02:31:25Z',
    },
    {
      id: 1138619224,
      name: 'app_motoboyv2.1',
      fullName: 'Isaias-Morais/app_motoboyv2.1',
      description:
        'Aplicação Python + FastAPI + PostgreSQL + PWA para controle de ganhos, custos por km, abastecimentos, manutenções e lucro líquido para motoboys.',
      htmlUrl: 'https://github.com/Isaias-Morais/app_motoboyv2.1',
      homepage: null,
      language: 'Python',
      languages: {
        Python: 64007,
        JavaScript: 30694,
        HTML: 26969,
      },
      stars: 0,
      forks: 0,
      topics: [],
      fork: false,
      archived: false,
      defaultBranch: 'master',
      createdAt: '2026-01-20T22:48:31Z',
      updatedAt: '2026-11-10T16:06:23Z',
      pushedAt: '2026-11-02T20:05:21Z',
    },
    {
      id: 1190184321,
      name: 'MiniApiMotoboy',
      fullName: 'Isaias-Morais/MiniApiMotoboy',
      description:
        'API REST em Python com FastAPI, SQLAlchemy e SQLite para gerenciamento de pedidos e disponibilidade de motoboys.',
      htmlUrl: 'https://github.com/Isaias-Morais/MiniApiMotoboy',
      homepage: null,
      language: 'Python',
      languages: {
        Python: 20634,
      },
      stars: 0,
      forks: 0,
      topics: [],
      fork: false,
      archived: false,
      defaultBranch: 'master',
      createdAt: '2026-03-24T03:26:02Z',
      updatedAt: '2026-04-05T23:24:57Z',
      pushedAt: '2026-04-05T23:24:54Z',
    },
    {
      id: 1471218834,
      name: 'Safai_OS',
      fullName: 'Isaias-Morais/Safai_OS',
      description:
        'A multimodal municipal intelligence and orchestration framework for autonomous waste-event detection, contextual classification, priority inference, operational dispatch, and closed-loop remediation verification.',
      htmlUrl: 'https://github.com/Isaias-Morais/Safai_OS',
      homepage: null,
      language: 'Python',
      languages: {
        Python: 371720,
        PLpgSQL: 40490,
        JavaScript: 14692,
      },
      stars: 0,
      forks: 0,
      topics: [],
      fork: true,
      archived: false,
      defaultBranch: 'main',
      createdAt: '2026-11-25T04:18:49Z',
      updatedAt: '2026-11-25T04:18:50Z',
      pushedAt: '2026-11-28T13:43:30Z',
    },
    {
      id: 1107587597,
      name: 'Isaias-Morais',
      fullName: 'Isaias-Morais/Isaias-Morais',
      description: null,
      htmlUrl: 'https://github.com/Isaias-Morais/Isaias-Morais',
      homepage: null,
      language: null,
      languages: {},
      stars: 0,
      forks: 0,
      topics: [],
      fork: false,
      archived: false,
      defaultBranch: 'main',
      createdAt: '2025-12-01T10:47:33Z',
      updatedAt: '2026-11-02T20:17:20Z',
      pushedAt: '2026-11-02T20:17:15Z',
    },
  ],
  contributions: [
    {
      id: 'safai-os-pr-37',
      repository: 'TheVicky1/Safai_OS',
      repositoryUrl: 'https://github.com/TheVicky1/Safai_OS',
      type: 'pull-request',
      title: 'feat(api): add health check and system telemetry schema',
      summary:
        'Implementação dos schemas Pydantic v2 ComponentStatus e HealthResponse em src/schemas/health.py (fechando a issue #32), atualização de dependências e expansão de testes unitários em tests/test_api_schemas.py (+134/-7 linhas em 5 arquivos).',
      status: 'merged',
      url: 'https://github.com/TheVicky1/Safai_OS/pull/37',
      date: '2026-12-01T06:43:08Z',
      technologies: ['Python', 'Pydantic', 'Pytest', 'Flake8'],
    },
  ],
  lastSyncedAt: '2026-12-17T02:14:52Z',
};
