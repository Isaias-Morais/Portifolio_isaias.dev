import type { ProjectCaseStudy } from '../types/portfolio';

export const PROJECTS_DATA: ProjectCaseStudy[] = [
  {
    id: 'entre-nos',
    title: 'Entre Nós',
    subtitle:
      'PWA mobile-first (FastAPI + PostgreSQL 16 + React/TS) para casais à distância com confirmação mútua de reencontro',
    shortDescription:
      'Aplicação PWA em container único para exatamente duas pessoas acompanharem a contagem até o próximo encontro, com validação de presença no servidor via QR Code dinâmico (20 s) ou código curto (XXXX-XXXX), sem confiança no relógio do cliente.',
    repoName: 'entre_nos',
    category: 'Full-Stack API & PWA',
    status: 'active',
    featured: true,
    illustration: 'presence-pwa',
    year: '2026',
    metrics: [
      { label: 'Versão', value: '0.9.0-rc1' },
      { label: 'Deploy', value: 'Docker Single Container' },
    ],
    problem:
      'Aplicativos simples de contagem para casais dependem de cliques unilaterais e do horário local do dispositivo, abrindo brecha para inconsistências, registros duplicados em falhas de rede e perda de histórico.',
    objective:
      'Desenvolver um PWA mobile-first de orçamento zero (R$ 0,00/mês) onde o backend FastAPI e o PostgreSQL 16 são autoridade única sobre os contadores, exigindo confirmação mútua com evidência de presença validada no servidor.',
    architecture: {
      description:
        'Monólito modular síncrono em Python/FastAPI servindo a API /api/v1/* e os arquivos estáticos do PWA React/TypeScript no mesmo container Docker multi-stage não-root (same-origin), respaldado por PostgreSQL 16 (10 tabelas, SELECT ... FOR UPDATE, índices únicos parciais) e 18 ADRs documentadas.',
      layers: [
        {
          name: 'Frontend PWA & Acessibilidade',
          responsibility:
            'Interface mobile-first orientada a features com React, TypeScript strict, Vite, Tailwind CSS, TanStack Query, VitePWA/Workbox e temas Claro/Escuro + Sistema (WCAG 2.1 AA 40/40).',
          technologies: ['React', 'TypeScript', 'Tailwind CSS', 'TanStack Query', 'VitePWA'],
        },
        {
          name: 'Segurança, Sessão & Resiliência',
          responsibility:
            'Autenticação própria com Argon2id (19 MiB + semáforo), cookies HttpOnly; Secure; SameSite=Lax, CSRF HMAC determinístico, CSP estrita, rate limit e middleware de idempotência.',
          technologies: ['Argon2id', 'CSRF HMAC', 'CSP', 'Idempotency'],
        },
        {
          name: 'Domínio Modular (FastAPI)',
          responsibility:
            'Módulos desacoplados em backend/app/modules/ (auth, pairs, meetings, reunions, privacy) com validação Pydantic e polling curto (2,5–3 s) apenas durante sessões ativas.',
          technologies: ['Python 3.12', 'FastAPI', 'Pydantic'],
        },
        {
          name: 'Persistência & Concorrência',
          responsibility:
            'SQLAlchemy 2.0 síncrono (psycopg v3), Alembic e PostgreSQL 16 usando TIMESTAMPTZ + NOW() UTC, CHECK constraints, índices únicos parciais e SELECT ... FOR UPDATE.',
          technologies: ['SQLAlchemy 2.0', 'Alembic', 'PostgreSQL 16', 'psycopg v3'],
        },
        {
          name: 'Container Único & Automação',
          responsibility:
            'Dockerfile multi-stage não-root, docker-compose.yml (postgres:16-alpine), CI no GitHub Actions (ci.yml), backup diário criptografado (backup-pg.yml), limpeza automática (cleanup-db.yml), testes Pytest/Vitest/Playwright/k6 e gitleaks.',
          technologies: ['Docker', 'GitHub Actions', 'Pytest', 'Playwright', 'k6'],
        },
      ],
      dataFlow:
        'PWA (QR 20s / Código Curto) -> FastAPI (Argon2id + CSRF + Idempotency) -> Módulos Sync -> PostgreSQL 16 (FOR UPDATE)',
    },
    technologies: [
      'Python',
      'FastAPI',
      'PostgreSQL',
      'SQLAlchemy',
      'Alembic',
      'Pydantic',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Docker',
      'Pytest',
      'Playwright',
    ],
    features: [
      'Confirmação mútua de reencontro via QR Code dinâmico (20 s + 5 s de tolerância) ou código curto XXXX-XXXX (3 min, limite de 5 erros), compatível com Android e iOS Safari.',
      'Relógio autoritativo no servidor (TIMESTAMPTZ / NOW() UTC) impedindo manipulação pelo horário do dispositivo.',
      'Proteção contra duplicidade por chave de idempotência, índices únicos parciais e travas transacionais SELECT ... FOR UPDATE.',
      'Autenticação Argon2id calibrada para containers de 256–512 MB RAM, cookies HttpOnly, proteção CSRF HMAC e auditoria de segurança/WCAG (Fases 8–14 concluídas; RC1 0.9.0-rc1).',
      'Rotinas automatizadas via GitHub Actions para CI, pg_dump criptografado diário e limpeza de registros expirados, além de geração de tipos TypeScript via OpenAPI.',
    ],
    challenges: [
      'Garantir prova de proximidade em Android e iOS Safari sem depender de Web Bluetooth/Web NFC ou apps nativos pagos, resolvido com QR dinâmico de curta duração e fallback por código curto.',
      'Evitar condições de corrida e duplicidade de reencontros em redes móveis instáveis, mitigado com middleware de idempotência e bloqueios transacionais no PostgreSQL 16.',
      'Rodar Argon2id com segurança dentro de limites de 256–512 MB de RAM em free tier, controlado via parâmetros calibrados (19 MiB, t=2, p=1) e semáforo de concorrência.',
    ],
    learnings: [
      'Governança de engenharia com 18 ADRs, documentação viva de requisitos/segurança (STRIDE) e Security Gates por fase.',
      'Escolha consciente de SQLAlchemy 2.0 síncrono com pool enxuto e container único same-origin para reduzir complexidade operacional e eliminar CORS complexo.',
      'Integração entre contrato OpenAPI, geração de tipos TypeScript, testes automatizados (Pytest, Vitest, Playwright, k6) e auditoria WCAG 2.1 AA.',
    ],
    links: [
      {
        label: 'Repositório GitHub',
        url: 'https://github.com/Isaias-Morais/entre_nos',
        kind: 'github',
      },
    ],
  },
  {
    id: 'app-motoboy',
    title: 'App Motoboy V2.1',
    subtitle: 'Sistema full-stack (FastAPI + PostgreSQL + PWA) para gestão financeira e operacional de motoboys',
    shortDescription:
      'API REST em camadas com autenticação JWT, controle de múltiplas motos, validação cronológica de odômetro e cálculo de lucro líquido com frontend PWA e testes E2E.',
    repoName: 'app_motoboyv2.1',
    category: 'Backend API & PWA',
    status: 'completed',
    featured: true,
    illustration: 'delivery-platform',
    year: '2026',
    metrics: [
      { label: 'Execução', value: 'Local (API + PWA)' },
      { label: 'Testes', value: 'Playwright E2E' },
    ],
    problem:
      'Motoboys que trabalham de forma autônoma frequentemente acompanham apenas o faturamento bruto do dia, sem visibilidade real do custo por quilômetro rodado (combustível e manutenção) nem do lucro líquido efetivo por moto.',
    objective:
      'Construir uma API REST estruturada em Python com FastAPI e banco relacional PostgreSQL para registrar jornadas, abastecimentos e manutenções, calcular indicadores financeiros em janela móvel e expor um PWA simples para uso diário.',
    architecture: {
      description:
        'Backend organizado em arquitetura em camadas sob backend/app/ com separação explícita entre roteamento HTTP, regras de negócio, acesso a dados, segurança JWT e modelos ORM, consumido por um frontend estático PWA (HTML5, CSS3 e JavaScript puro) e validado por testes ponta a ponta.',
      layers: [
        {
          name: 'Camada de Roteamento & Contratos',
          responsibility:
            'Exposição dos endpoints REST, validação de payloads com Pydantic 2 e configuração de CORS.',
          technologies: ['FastAPI 0.139.0', 'Pydantic 2.13.4', 'Uvicorn'],
        },
        {
          name: 'Segurança & Autenticação',
          responsibility:
            'Hash de senhas com bcrypt/passlib e emissão/validação de tokens JWT HS256 com validação mínima de 32 bytes para SECRET_KEY.',
          technologies: ['python-jose', 'passlib', 'bcrypt'],
        },
        {
          name: 'Camada de Serviços & Regras de Negócio',
          responsibility:
            'Cálculos de custo por km em janela de 30 dias, relatórios por período, troca de moto ativa e validação cronológica de quilometragem.',
          technologies: ['Python', 'dashboard_service', 'quilometragem_service'],
        },
        {
          name: 'Persistência & Migração',
          responsibility:
            'Repositórios desacoplados sobre SQLAlchemy 2 e PostgreSQL com suporte a múltiplas motos por entregador.',
          technologies: ['SQLAlchemy 2.0.51', 'PostgreSQL', 'psycopg 3.3.4'],
        },
        {
          name: 'Frontend PWA & E2E',
          responsibility:
            'Telas estáticas instaláveis com Service Worker, fallback offline e suíte Playwright em Chromium.',
          technologies: ['HTML5', 'CSS3', 'JavaScript', 'Playwright'],
        },
      ],
      dataFlow:
        'Frontend PWA -> JWT Bearer -> FastAPI Routers -> Services (Regras & KM) -> Repositories -> PostgreSQL',
    },
    technologies: [
      'Python',
      'FastAPI',
      'SQLAlchemy',
      'Pydantic',
      'PostgreSQL',
      'JWT',
      'JavaScript',
      'HTML',
      'CSS',
      'Playwright',
    ],
    features: [
      'Cadastro de motoboy, login OAuth2/JWT (/Motoboy/create, /Motoboy/auth, /Motoboy/me) e atualização de perfil/senha.',
      'Gestão de múltiplas motos por usuário com seleção de moto ativa (/moto/* e /Motoboy/ativa/moto).',
      'Registro de dias trabalhados (/dia_de_trabalhada/*), abastecimentos (/abastecimento/*) e manutenções (/manutencao/*).',
      'Resumo diário com média móvel de 30 dias (/dashboard/resumo) e relatório consolidado por intervalo de datas (/dashboard/relatorio).',
      'PWA com manifest.webmanifest, service-worker.js, página offline e fluxo ponta a ponta automatizado no Playwright (e2e/fluxo-principal.spec.js).',
    ],
    challenges: [
      'Impedir inconsistências históricas de odômetro ao inserir ou editar registros fora de ordem cronológica, resolvidas comparando registros anteriores e posteriores entre jornadas, abastecimentos e manutenções.',
      'Garantir que indicadores diários não ficassem distorcidos por abastecimentos ou manutenções pontuais, adotando uma janela de 30 dias para cálculo de custo médio por km.',
      'Reforçar a inicialização segura da API exigindo SECRET_KEY com no mínimo 32 bytes antes de subir os endpoints JWT.',
    ],
    learnings: [
      'Estruturação prática de APIs FastAPI em camadas (routers, service, repository, models, schemas, security).',
      'Modelagem relacional no PostgreSQL com evolução de schema via script SQL para vincular registros à moto ativa.',
      'Integração real entre backend REST e frontend desacoplado validada automaticamente com testes E2E no navegador.',
    ],
    links: [
      {
        label: 'Repositório GitHub',
        url: 'https://github.com/Isaias-Morais/app_motoboyv2.1',
        kind: 'github',
      },
    ],
  },
  {
    id: 'jobs-agent',
    title: 'JobsAgent',
    subtitle: 'Agente CLI assíncrono em Python para coleta, avaliação por IA, geração de CV em PDF e alertas no Telegram',
    shortDescription:
      'Pipeline autônomo e ultraleve projetado para servidores Linux ARM com pouca RAM: coleta 7 fontes públicas, ranqueia vagas com LLM (Gemini + fallback OpenRouter), gera PDF de 1 página e envia no Telegram.',
    repoName: 'JobsAgent',
    category: 'Automação & IA',
    status: 'completed',
    featured: true,
    illustration: 'automation-agent',
    year: '2026',
    metrics: [
      { label: 'Fontes', value: '7 públicas' },
      { label: 'Alvo', value: 'Linux ARM / 512MB' },
    ],
    problem:
      'Monitorar manualmente múltiplos portais de vagas remotas e adaptar o currículo para cada oportunidade consome tempo, enquanto ferramentas baseadas em Playwright/Chromium ou WeasyPrint exigem muita RAM e falham em VPS gratuitas.',
    objective:
      'Desenvolver um pipeline CLI assíncrono em Python 3.12+ com baixíssimo consumo de memória para coletar vagas em paralelo, eliminar duplicatas no SQLite, avaliar compatibilidade com Structured Outputs e gerar currículos A4 em PDF prontos para envio.',
    architecture: {
      description:
        'Pipeline assíncrono modular executado via CLI (main.py) com flags de controle (--dry-run, --skip-collect, --limit, --min-score), filtro de logging para mascaramento de tokens e testes unitários/assíncronos sem chamadas externas.',
      layers: [
        {
          name: 'Coletores Concorrentes',
          responsibility:
            'Consulta paralela via httpx.AsyncClient a 7 fontes (GitHub issues, Remotive, Arbeitnow, RemoteOK, Jobicy, Himalayas e feeds RSS do We Work Remotely) com pré-filtro por palavra inteira.',
          technologies: ['Python 3.12+', 'httpx', 'asyncio', 'xml.etree.ElementTree'],
        },
        {
          name: 'Persistência & Deduplicação',
          responsibility:
            'Armazenamento local em SQLite (data/jobs.db) com INSERT OR IGNORE garantindo unicidade por id e url e controle de ciclo de status (new, notified, applied, ignored).',
          technologies: ['sqlite3', 'Pydantic'],
        },
        {
          name: 'Avaliador LLM com Fallback',
          responsibility:
            'Avaliação estruturada via AsyncOpenAI usando Gemini como primário e fallback automático para OpenRouter em erros 404/429/503/timeout, mais extração regex complementar de e-mail.',
          technologies: ['openai (AsyncOpenAI)', 'Pydantic', 'Gemini API', 'OpenRouter'],
        },
        {
          name: 'Gerador de PDF & Notificador',
          responsibility:
            'Renderização de currículo A4 em 1 página com fpdf2 a partir de data/master_cv.md e envio via Telegram Bot API (sendDocument/sendMessage).',
          technologies: ['fpdf2', 'Telegram Bot API', 'python-dotenv'],
        },
      ],
      dataFlow:
        '7 Fontes Públicas -> Pré-filtro Palavra Inteira -> SQLite (Dedup) -> LLM (Gemini -> OpenRouter) -> PDF (fpdf2) -> Telegram Bot',
    },
    technologies: [
      'Python',
      'Pydantic',
      'SQLite',
      'httpx',
      'OpenAI SDK',
      'fpdf2',
      'Linux ARM',
    ],
    features: [
      'Coleta concorrente em 7 fontes públicas sem exigir API keys pagas e ignorando Pull Requests nas issues do GitHub.',
      'Pré-filtro configurável por palavras inteiras (INCLUDE_KEYWORDS / EXCLUDE_KEYWORDS) antes de acionar LLMs.',
      'Fallback automático do Gemini para OpenRouter (incluindo modo JSON alternativo quando o modelo gratuito rejeita schema estrito).',
      'Geração de CV em PDF A4 de 1 página com detecção de fonte TrueType Unicode e fallback automático para Helvetica.',
      'Redação automática do TELEGRAM_BOT_TOKEN nos logs e suíte de testes com unittest/IsolatedAsyncioTestCase em tests/test_job_agent.py.',
    ],
    challenges: [
      'Manter a geração de PDF enxuta sem depender de Chromium ou bibliotecas C pesadas (cairo/pango), resolvido com layout determinístico em fpdf2 puro.',
      'Lidar com instabilidades e rate limits (404/429/503) em provedores gratuitos de LLM, mitigado com fallback automático para OpenRouter, modo JSON alternativo e pausa configurável entre avaliações.',
      'Evitar vazamento de credenciais em logs de clientes HTTP verbosos, tratado com mascaramento automático do TELEGRAM_BOT_TOKEN nos logs.',
    ],
    learnings: [
      'Orquestração assíncrona concorrente com asyncio.gather e tratamento isolado de falhas por fonte e por vaga.',
      'Uso de Structured Outputs com Pydantic para garantir contratos previsíveis em respostas de modelos de linguagem.',
      'Prática de testes assíncronos isolados com unittest e mocks sem dependência de rede.',
    ],
    links: [
      {
        label: 'Repositório GitHub',
        url: 'https://github.com/Isaias-Morais/JobsAgent',
        kind: 'github',
      },
    ],
  },
  {
    id: 'mini-api-motoboy',
    title: 'MiniApiMotoboy',
    subtitle: 'API REST backend-only em FastAPI para gerenciamento de pedidos e despacho de motoboys',
    shortDescription:
      'Serviço backend em Python, FastAPI, SQLAlchemy e SQLite que modela o ciclo de vida de entregas com máquina de estados via Enum e regras de disponibilidade de entregadores.',
    repoName: 'MiniApiMotoboy',
    category: 'Backend API',
    status: 'completed',
    featured: true,
    illustration: 'api-architecture',
    year: '2026',
    metrics: [
      { label: 'Escopo', value: 'Backend-only REST' },
      { label: 'Persistência', value: 'SQLAlchemy + SQLite' },
    ],
    problem:
      'Pequenos negócios com entregadores próprios precisam controlar o avanço dos pedidos e evitar que um motoboy ocupado receba múltiplas rotas simultâneas ou que etapas do fluxo de entrega sejam puladas.',
    objective:
      'Implementar uma API REST pura focada em lógica de negócio, máquina de estados explícita e organização modular em camadas para gerenciar pedidos e motoboys via HTTP/Swagger.',
    architecture: {
      description:
        'Aplicação backend em camadas na raiz do projeto (routers, service, repository, models, schemas, database) expondo documentação interativa Swagger UI em /docs e persistindo entidades em SQLite via SQLAlchemy.',
      layers: [
        {
          name: 'Routers FastAPI',
          responsibility:
            'Endpoints REST nos prefixos /pedidos e /motoboy para CRUD e transições específicas de status e rota.',
          technologies: ['FastAPI', 'Pydantic'],
        },
        {
          name: 'Services & Máquina de Estados',
          responsibility:
            'Validação de transições de StatusPedidos (pendente -> preparando -> pronto -> aguadando_motoboy -> em_rota -> entregue/falha_na_entrega/cancelado) e controle de disponibilidade.',
          technologies: ['Python Enum', 'pedidos_service', 'motoboy_service'],
        },
        {
          name: 'Repository & Persistência',
          responsibility:
            'Operações de consulta e atualização de pedidos e motoboys disponíveis sobre SQLite.',
          technologies: ['SQLAlchemy', 'SQLite'],
        },
      ],
      dataFlow:
        'HTTP Client -> /pedidos & /motoboy Routers -> Service (Regras de Estado) -> Repository -> SQLite',
    },
    technologies: ['Python', 'FastAPI', 'SQLAlchemy', 'SQLite', 'Pydantic'],
    features: [
      'CRUD completo e endpoints de transição de pedidos (/pedidos/{id}/aceita_pedido, cancela_pedido, pronto_pedido, aguardando_motoboy_pedido, definir_motoboy_id).',
      'Gestão de motoboys com controle de status ativo/inativo, livre/ocupado e ações de rota (/motoboy/{id}/ativo, livre, inicia_rota, finalizar_rota, falha).',
      'Liberação automática do motoboy ao finalizar a entrega ou registrar falha na entrega.',
      'Bloqueio de transições inválidas e atribuição exclusiva de motoboy disponível.',
    ],
    challenges: [
      'Garantir que pedidos nunca iniciem rota sem entregador vinculado e não pulem etapas intermediárias da máquina de estados.',
      'Sincronizar o estado do pedido com a disponibilidade (livre/ocupado) do motoboy dentro da camada de serviço.',
    ],
    learnings: [
      'Modelagem de fluxos de domínio reais com Enum em Python e validações explícitas com HTTPException.',
      'Base arquitetural e de regras de negócio que precedeu a evolução para o App Motoboy V2.1.',
    ],
    links: [
      {
        label: 'Repositório GitHub',
        url: 'https://github.com/Isaias-Morais/MiniApiMotoboy',
        kind: 'github',
      },
    ],
  },
  {
    id: 'atlas',
    title: 'Atlas (ATLAS0.1)',
    subtitle: 'Assistente pessoal modular com backend Python/FastAPI e interface web para comandos de texto e voz',
    shortDescription:
      'Projeto em desenvolvimento de assistente pessoal orientado a comandos de texto e voz, estruturado com dispatcher modular em FastAPI, SQLAlchemy e PostgreSQL.',
    category: 'Backend & Assistente Pessoal',
    status: 'in-progress',
    featured: true,
    illustration: 'ai-assistant',
    year: '2026',
    metrics: [
      { label: 'Visibilidade', value: 'Repositório privado' },
      { label: 'Status', value: 'Em desenvolvimento' },
    ],
    problem:
      'Centralizar diferentes rotinas e comandos cotidianos em uma única interface capaz de interpretar entradas em texto ou voz e roteá-las de forma extensível para módulos especializados.',
    objective:
      'Construir um assistente pessoal com interface web leve e backend em Python/FastAPI usando arquitetura modular, dispatcher de intenções/comandos e integração com serviços externos.',
    architecture: {
      description:
        'Arquitetura modular dividida entre interface web de entrada (HTML, CSS e JavaScript) e backend em Python com FastAPI, Pydantic, SQLAlchemy e PostgreSQL, utilizando um dispatcher central para encaminhar comandos interpretados para handlers e serviços externos.',
      layers: [
        {
          name: 'Interface Web',
          responsibility:
            'Captura de comandos em texto e voz no navegador e exibição das respostas ao usuário.',
          technologies: ['HTML', 'CSS', 'JavaScript'],
        },
        {
          name: 'API & Validação (Backend)',
          responsibility:
            'Recepção das requisições de comando e validação tipada dos contratos de entrada e saída.',
          technologies: ['Python', 'FastAPI', 'Pydantic'],
        },
        {
          name: 'Dispatcher & Serviços Externos',
          responsibility:
            'Interpretação do comando recebido, roteamento para funcionalidades específicas e comunicação com integrações externas.',
          technologies: ['Python', 'Dispatcher Modular'],
        },
        {
          name: 'Persistência',
          responsibility:
            'Armazenamento relacional de histórico, configurações e dados das rotinas do assistente.',
          technologies: ['SQLAlchemy', 'PostgreSQL'],
        },
      ],
      dataFlow:
        'Interface Web (Texto/Voz) -> FastAPI/Pydantic -> Dispatcher Modular -> Serviços Externos / PostgreSQL',
    },
    technologies: [
      'Python',
      'FastAPI',
      'Pydantic',
      'SQLAlchemy',
      'PostgreSQL',
      'JavaScript',
      'HTML',
      'CSS',
    ],
    features: [
      'Interpretação de comandos em texto e voz enviados pela interface web.',
      'Roteamento desacoplado via dispatcher para encaminhar comandos a funcionalidades específicas.',
      'Camada de integração para conectar serviços externos ao fluxo do assistente.',
      'Persistência relacional apoiada em SQLAlchemy e PostgreSQL.',
    ],
    challenges: [
      'Desacoplar a interpretação de comandos da execução das funcionalidades por meio de um dispatcher extensível.',
      'Projeto mantido em repositório privado durante o desenvolvimento ativo, sem exposição pública de código ou endpoints.',
    ],
    learnings: [
      'Desenho de arquitetura modular orientada a despacho de comandos e separação entre núcleo de roteamento e integrações.',
      'Combinação de contratos tipados com Pydantic e persistência relacional em PostgreSQL para evoluir novas ações sem acoplamento excessivo.',
    ],
    links: [],
  },
];

export default PROJECTS_DATA;
