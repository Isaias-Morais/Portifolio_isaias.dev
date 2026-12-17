import type { ProfileContactLink, ProfileData } from '../types/portfolio';

const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL?.trim() ?? '';

const CONTACT_LINKS: ProfileContactLink[] = [
  {
    label: 'GitHub',
    url: 'https://github.com/Isaias-Morais',
    handle: '@Isaias-Morais',
    kind: 'github',
  },
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/isaias-morais-058914305',
    handle: 'isaias-morais-058914305',
    kind: 'linkedin',
  },
  ...(CONTACT_EMAIL
    ? [
        {
          label: 'E-mail',
          url: `mailto:${CONTACT_EMAIL}`,
          handle: CONTACT_EMAIL,
          kind: 'email' as const,
        },
      ]
    : []),
];

export const PROFILE_DATA: ProfileData = {
  name: 'Isaías Morais de Lima',
  role: 'Backend Python Developer | Software Engineering Student',
  headline: 'Construindo soluções através de código.',
  heroSummary:
    'Estudante de Engenharia de Software na Estácio de Sá, focado em construir APIs REST com Python e FastAPI, modelagem relacional com PostgreSQL/SQLite e automações orientadas a problemas reais.',
  aboutParagraphs: [
    'Sou estudante de Engenharia de Software na Estácio de Sá e direcionei minha formação prática para o desenvolvimento Backend com Python. Comecei criando scripts locais e APIs simples para entender regras de negócio e persistência de dados, evoluindo para aplicações completas com FastAPI, Pydantic, SQLAlchemy e bancos relacionais.',
    'Meu interesse principal está na estruturação de serviços confiáveis: separação clara entre routers, services e repositories, validação rigorosa de entradas, autenticação JWT, consistência transacional no PostgreSQL/SQLite e automações assíncronas que rodam com baixo consumo de recursos.',
    'Prefiro aprender resolvendo problemas concretos — seja organizando o controle financeiro e operacional de motoboys, automatizando a triagem de vagas com LLMs ou contribuindo em repositórios open source. Busco minha primeira oportunidade remota como desenvolvedor backend júnior ou estagiário para contribuir em código de produção.',
  ],
  location: 'Rio de Janeiro, Brasil',
  availability: {
    available: true,
    label: 'Disponível para trabalho remoto',
  },
  githubUsername: 'Isaias-Morais',
  email: CONTACT_EMAIL,
  links: CONTACT_LINKS,
  highlights: [
    {
      label: 'Python & FastAPI',
      description:
        'APIs REST em camadas com validação tipada via Pydantic v2 e autenticação JWT.',
    },
    {
      label: 'Dados Relacionais',
      description:
        'Modelagem e consultas com PostgreSQL, SQLite e SQLAlchemy ORM.',
    },
    {
      label: 'Engenharia de Software',
      description:
        'Graduação em andamento na Estácio de Sá com prática em testes e automação.',
    },
    {
      label: 'Open Source',
      description:
        'Contribuição integrada (PR #37) em schemas de telemetria no projeto Safai_OS.',
    },
  ],
  principles: [
    'Separar responsabilidades entre rotas HTTP, regras de negócio e acesso a dados.',
    'Validar contratos e regras críticas no servidor antes de persistir estado.',
    'Priorizar soluções enxutas, legíveis e testáveis ao invés de complexidade gratuita.',
    'Documentar decisões técnicas, fluxos e limitações com transparência.',
  ],
};

export default PROFILE_DATA;
