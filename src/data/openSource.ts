import type { OpenSourceContribution } from '../types/portfolio';

export const OPEN_SOURCE_CONTRIBUTIONS: OpenSourceContribution[] = [
  {
    id: 'assistec-collab',
    repository: 'jonathasmaragogi/ASSISTEC',
    repositoryUrl: 'https://github.com/jonathasmaragogi/ASSISTEC',
    type: 'collaborative-project',
    title:
      'Auditoria técnica, segurança RBAC, integridade de dados e produção local — ASSISTEC',
    summary:
      'Contribuição técnica direta no repositório do projeto colaborativo ASSISTEC (sistema local-first de gestão de ordens de serviço, clientes, estoque e financeiro para assistência técnica): condução de auditoria completa da base de código e liderança na resolução de 100% dos achados críticos e altos até a entrega de uma versão funcional para uso real.',
    metrics: [
      { label: 'Auditoria', value: '74 arquivos · 68 achados' },
      { label: 'Críticos e altos', value: '25/25 (100%)' },
      { label: 'Testes', value: '101 automatizados' },
    ],
    highlights: [
      'Segurança e RBAC: correção de bypasses de permissão entre perfis (Administrador, Atendente, Financeiro e Técnico), unificação da matriz de autorização entre API e frontend, rate limit por conta/IP atrás de proxy (trust proxy), proteção do setup inicial e tratamento global de sessão expirada (401) via apiFetch.',
      'Banco de dados e integridade financeira: ativação de SQLite em modo WAL + busy_timeout, migrações atômicas com backup pré-migração e bloqueio de downgrade (schema v14), padronização UTC vs. horário local, máquina de estados nas O.S., migração de valores financeiros para centavos inteiros e mitigação de CSV Formula Injection.',
      'Arquitetura e testes automatizados: refatoração do backend separando rotas (routes/), repositórios SQL (repositories/) e validações compartilhadas, com suíte de 101 testes automatizados (node:test) cobrindo backend (:memory:), frontend, segurança Electron e proxy HTTPS.',
      'Desktop e rede local de produção: correção do startup empacotado (ELECTRON_RUN_AS_NODE), serviço Windows e empacotamento seguro (asarUnpack, scripts em extraResources, staging opt-in), endurecimento do Electron (will-navigate, permissões e allowlist de URLs), diagnóstico de split-brain do banco e servidor HTTPS nativo em Node com proxy reverso e suporte a SSE.',
    ],
    status: 'active',
    url: 'https://github.com/jonathasmaragogi/ASSISTEC',
    date: 'Dez 2026 — Atual',
    technologies: [
      'Node.js',
      'Express 5',
      'SQLite',
      'React 19',
      'Vite',
      'Electron',
      'JavaScript',
      'PowerShell',
      'HTTPS/TLS',
      'SSE',
      'node:test',
      'Oxlint',
      'Git',
    ],
  },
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
