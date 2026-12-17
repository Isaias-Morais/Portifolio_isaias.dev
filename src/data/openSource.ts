import type { OpenSourceContribution } from '../types/portfolio';

export const OPEN_SOURCE_CONTRIBUTIONS: OpenSourceContribution[] = [
  {
    id: 'safai-os-pr-37',
    repository: 'TheVicky1/Safai_OS',
    repositoryUrl: 'https://github.com/TheVicky1/Safai_OS',
    type: 'pull-request',
    title: 'feat(api): add health check and system telemetry schema (PR #37)',
    summary:
      'Contribuição em repositório de terceiros (fechando a issue #32): implementação dos modelos Pydantic v2 ComponentStatus e HealthResponse em src/schemas/health.py com validação de latência/uptime finitos e não negativos, declaração de pydantic>=2.0.0 em pyproject.toml e requirements.txt, e ampliação de testes unitários em tests/test_api_schemas.py (6 commits, 5 arquivos alterados, +134/-7 linhas; merged em 01/12/2026).',
    status: 'merged',
    url: 'https://github.com/TheVicky1/Safai_OS/pull/37',
    date: '2026-12-01T06:43:08Z',
    technologies: ['Python', 'Pydantic', 'Pytest', 'Flake8'],
  },
];

export default OPEN_SOURCE_CONTRIBUTIONS;
