import type { TimelineEntry } from '../types/portfolio';

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'edu-estacio',
    period: 'Em andamento',
    title: 'Bacharelado em Engenharia de Software',
    organization: 'Estácio de Sá',
    kind: 'education',
    description:
      'Formação acadêmica em Engenharia de Software combinada com prática constante em desenvolvimento backend Python, bancos de dados relacionais e arquitetura de APIs.',
    highlights: [
      'Foco prático em modelagem de dados, lógica de negócio e organização em camadas.',
      'Aplicação dos conceitos acadêmicos em projetos reais e contribuições open source.',
    ],
    technologies: ['Python', 'SQL', 'Engenharia de Software'],
  },
  {
    id: 'collab-assistec-2026-12',
    period: 'Dez 2026 — Atual',
    title: 'ASSISTEC — Auditoria Técnica, Segurança e Produção em Equipe',
    organization: 'jonathasmaragogi/ASSISTEC',
    kind: 'collaboration',
    description:
      'Atuação técnica direta em projeto colaborativo local-first para gestão de assistência técnica (O.S., clientes, estoque e financeiro), conduzindo auditoria de 74 arquivos (68 achados) e liderando a resolução de 100% dos 25 pontos críticos e altos até a entrega pronta para uso real.',
    highlights: [
      'Correção de bypasses RBAC entre perfis, rate limit atrás de proxy (trust proxy) e sessão global 401 via apiFetch.',
      'SQLite em modo WAL com migrações atômicas (schema v14), cálculos em centavos inteiros e 101 testes automatizados (node:test).',
      'Empacotamento Electron seguro, serviço Windows e servidor HTTPS nativo em Node com proxy reverso e suporte a SSE.',
    ],
    technologies: [
      'Node.js',
      'Express 5',
      'SQLite',
      'React 19',
      'Electron',
      'HTTPS/TLS',
      'node:test',
    ],
  },
  {
    id: 'project-entre-nos-2026-12',
    period: 'Dez 2026',
    title: 'Entre Nós (0.9.0-rc1) — PWA Full-Stack com Confirmação Mútua',
    organization: 'Isaias-Morais/entre_nos',
    kind: 'project',
    description:
      'Desenvolvimento de aplicação PWA mobile-first em container único Docker (FastAPI, SQLAlchemy 2.0 sync, PostgreSQL 16, Alembic e React/TypeScript) com validação de presença no servidor via QR dinâmico e código curto.',
    highlights: [
      '10 regras invioláveis, idempotência e bloqueios transacionais SELECT ... FOR UPDATE para evitar duplicidades.',
      'Autenticação Argon2id calibrada, cookies HttpOnly, CSRF HMAC e auditoria WCAG 2.1 AA (Claro e Escuro).',
      'Rotinas GitHub Actions de CI, backup pg_dump criptografado e limpeza automática com Pytest, Vitest, Playwright e k6.',
    ],
    technologies: [
      'Python',
      'FastAPI',
      'PostgreSQL',
      'Alembic',
      'React',
      'TypeScript',
      'Docker',
    ],
  },
  {
    id: 'milestone-jobsagent-2026-12',
    period: 'Dez 2026',
    title: 'JobsAgent — Pipeline Assíncrono com LLM e PDF',
    organization: 'Isaias-Morais/JobsAgent',
    kind: 'project',
    description:
      'Desenvolvimento de agente CLI assíncrono em Python 3.12+ projetado para servidores Linux ARM com baixa memória, integrando 7 fontes públicas de vagas, SQLite, Gemini/OpenRouter, fpdf2 e Telegram.',
    highlights: [
      'Coleta concorrente com httpx e deduplicação por URL no SQLite.',
      'Fallback automático entre provedores LLM com Structured Outputs (Pydantic) e suíte unittest.',
    ],
    technologies: ['Python', 'httpx', 'Pydantic', 'SQLite', 'fpdf2'],
  },
  {
    id: 'milestone-safaios-pr37-2026-12',
    period: 'Nov — Dez 2026',
    title: 'Contribuição Open Source integrada (PR #37)',
    organization: 'TheVicky1/Safai_OS',
    kind: 'milestone',
    description:
      'Pull Request #37 aberto em 25/11/2026 e integrado (merged) em 01/12/2026 no repositório TheVicky1/Safai_OS, implementando os schemas Pydantic v2 de health check e telemetria para a issue #32.',
    highlights: [
      '6 commits e 5 arquivos modificados (+134/-7 linhas), incluindo src/schemas/health.py e tests/test_api_schemas.py.',
      'Conformidade com revisão automatizada/mantenedor, Flake8 e bateria de testes pytest.',
    ],
    technologies: ['Python', 'Pydantic', 'Pytest', 'Git', 'GitHub'],
  },
  {
    id: 'project-motoboy-v21-2026',
    period: 'Jan — Nov 2026',
    title: 'App Motoboy V2.1 — API REST + PostgreSQL + PWA',
    organization: 'Isaias-Morais/app_motoboyv2.1',
    kind: 'project',
    description:
      'Evolução de aplicação local para sistema completo em FastAPI, SQLAlchemy 2, PostgreSQL e frontend PWA para controle financeiro e operacional de motoboys, com testes E2E em Playwright.',
    highlights: [
      'Autenticação JWT HS256, suporte a múltiplas motos e cálculo de lucro líquido/custo por km.',
      'Validação cronológica de quilometragem entre jornadas, abastecimentos e manutenções.',
    ],
    technologies: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'JWT', 'Playwright'],
  },
  {
    id: 'project-mini-api-2026',
    period: 'Mar — Abr 2026',
    title: 'MiniApiMotoboy — Máquina de Estados de Entregas',
    organization: 'Isaias-Morais/MiniApiMotoboy',
    kind: 'project',
    description:
      'API REST backend-only construída em FastAPI, SQLAlchemy e SQLite para gerenciar o ciclo de pedidos e a disponibilidade de entregadores com regras de negócio explícitas.',
    highlights: [
      'Máquina de estados baseada em Enum (StatusPedidos) impedindo saltos de etapa.',
      'Estruturação em routers, services e repositories.',
    ],
    technologies: ['Python', 'FastAPI', 'SQLAlchemy', 'SQLite'],
  },
  {
    id: 'milestone-github-start-2025',
    period: 'Out 2025',
    title: 'Início da trajetória pública no GitHub',
    organization: 'github.com/Isaias-Morais',
    kind: 'milestone',
    description:
      'Criação da conta pública no GitHub em 13/10/2025 e publicação dos primeiros repositórios focados em Python, FastAPI e bancos de dados.',
    technologies: ['Python', 'Git', 'GitHub'],
  },
];

export default TIMELINE_ENTRIES;
