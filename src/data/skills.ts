import type { SkillCategory } from '../types/portfolio';

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'backend',
    title: 'Backend',
    description:
      'Construção de APIs REST, serviços assíncronos e validação de contratos de dados em Python.',
    icon: 'server',
    items: [
      {
        name: 'Python',
        level: 'core',
        context:
          'Linguagem principal para APIs REST, CLIs assíncronas, regras de negócio e automações.',
      },
      {
        name: 'FastAPI',
        level: 'core',
        context:
          'Criação de rotas tipadas, injeção de dependências, middlewares CORS e documentação OpenAPI.',
      },
      {
        name: 'Pydantic',
        level: 'proficient',
        context:
          'Schemas de entrada/saída, validação de invariantes e Structured Outputs para LLMs.',
      },
    ],
  },
  {
    id: 'database',
    title: 'Banco de dados',
    description:
      'Modelagem relacional, mapeamento objeto-relacional e persistência consistente.',
    icon: 'database',
    items: [
      {
        name: 'PostgreSQL',
        level: 'proficient',
        context:
          'Banco relacional principal do App Motoboy V2.1 com driver psycopg e migrações SQL.',
      },
      {
        name: 'SQLite',
        level: 'proficient',
        context:
          'Persistência embarcada leve para deduplicação no JobsAgent e prototipagem rápida na MiniApiMotoboy.',
      },
      {
        name: 'SQLAlchemy',
        level: 'proficient',
        context:
          'Mapeamento de modelos, sessões transacionais e repositórios desacoplados em Python.',
      },
    ],
  },
  {
    id: 'tools',
    title: 'Ferramentas',
    description:
      'Versionamento, fluxo colaborativo em código aberto e ambiente de execução.',
    icon: 'wrench',
    items: [
      {
        name: 'Git',
        level: 'proficient',
        context:
          'Controle de versão, branches de feature e manutenção de histórico limpo em projetos e PRs.',
      },
      {
        name: 'GitHub',
        level: 'proficient',
        context:
          'Hospedagem de repositórios, fluxo de forks/Pull Requests e revisão em projetos open source.',
      },
      {
        name: 'Docker',
        level: 'familiar',
        context:
          'Uso de apoio para containers locais de banco de dados e padronização de ambiente.',
      },
      {
        name: 'Linux',
        level: 'familiar',
        context:
          'Uso em linha de comando e configuração de rotinas agendadas (cron) para execução em servidores enxutos.',
      },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    description:
      'Interfaces web diretas de apoio para consumo das APIs backend e testes de fluxo.',
    icon: 'layers',
    items: [
      {
        name: 'JavaScript',
        level: 'familiar',
        context:
          'Consumo de APIs REST via fetch, controle de sessão JWT e lógica de telas no App Motoboy.',
      },
      {
        name: 'HTML',
        level: 'familiar',
        context:
          'Estruturação semântica de formulários, dashboards e páginas PWA.',
      },
      {
        name: 'CSS',
        level: 'familiar',
        context:
          'Estilização responsiva de interfaces web de apoio sem dependência de frameworks pesados.',
      },
    ],
  },
];

export default SKILL_CATEGORIES;
