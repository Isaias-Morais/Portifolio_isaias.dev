# Portfólio — Isaías Morais (`isaias.dev`)

Portfólio profissional de **Isaías Morais de Lima** (*Backend Python Developer | Software Engineering Student*), construído com foco em estética minimalista de engenharia de software, estudo de caso técnico por projeto, acessibilidade e sincronização segura com a API pública do GitHub.

## Stack do Projeto

- **Core:** React 19 + TypeScript + Vite
- **Estilização:** Tailwind CSS v4 + CSS custom properties (Dark Mode padrão com suporte completo a Light Mode e script anti-FOUC)
- **Ícones & Ilustrações:** `lucide-react` + ilustrações arquiteturais em SVG inline (`ProjectIllustration.tsx`)
- **Qualidade & Tipagem:** TypeScript strict (`tsc --noEmit`), `oxlint` e build de produção Vite

## Estrutura de Pastas

```text
.
├── index.html                        # Metadados SEO/OG, fontes (Inter / JetBrains Mono) e script anti-FOUC
├── .env.example                      # Variáveis de ambiente opcionais (contato/formulário)
├── vite.config.ts                    # Configuração Vite + React + Tailwind v4
└── src/
    ├── App.tsx                       # Composição das seções, skip-link e sincronização GitHub
    ├── main.tsx                      # Ponto de entrada React
    ├── index.css                     # Tokens de tema (Dark/Light), foco acessível e utilitários de scroll-reveal
    ├── types/
    │   └── portfolio.ts              # Contratos TypeScript (Profile, Skills, Case Studies, GitHub, Timeline)
    ├── hooks/
    │   ├── useTheme.ts               # Alternância Dark/Light persistida em localStorage
    │   └── useScrollReveal.ts        # IntersectionObserver leve respeitando prefers-reduced-motion
    ├── services/
    │   └── github.ts                 # Cliente público da API do GitHub com cache (30 min) e fallback
    ├── data/
    │   ├── githubFallback.ts         # Snapshot factual para uso offline ou sob rate-limit
    │   ├── profile.ts                # Dados de perfil, sobre mim, disponibilidade e links
    │   ├── skills.ts                 # Categorias técnicas (Backend, Banco de dados, Ferramentas, Frontend)
    │   ├── projects.ts               # Estudos de caso (Entre Nós, App Motoboy V2.1, JobsAgent, MiniApiMotoboy, Atlas)
    │   ├── openSource.ts             # Colaborações técnicas e contribuições externas (ASSISTEC, Safai_OS)
    │   └── timeline.ts               # Formação acadêmica e marcos cronológicos verificados
    └── components/
        ├── Navbar.tsx                # Navegação fixa, seção ativa, toggle de tema e menu mobile acessível
        ├── Hero.tsx                  # Apresentação, disponibilidade remota e resumo técnico do GitHub
        ├── About.tsx                 # Trajetória, Engenharia de Software e princípios de desenvolvimento
        ├── TechStack.tsx             # Filtro por categoria e cards objetivos de tecnologias
        ├── Projects.tsx              # Filtro por stack, grade de estudos de caso e repositórios extras
        ├── ProjectCard.tsx           # Card interativo com status, métricas GitHub e ações
        ├── ProjectIllustration.tsx   # Diagramas SVG minimalistas da arquitetura de cada projeto
        ├── ProjectModal.tsx          # Modal acessível com os 8 tópicos completos do estudo de caso
        ├── OpenSource.tsx            # Projetos colaborativos e PRs externos (ASSISTEC, Safai_OS PR #37)
        ├── Timeline.tsx              # Linha do tempo vertical de formação e evolução técnica
        ├── Contact.tsx               # Links diretos com cópia e formulário acessível com fallback local
        └── Footer.tsx                # Rodapé minimalista com indicador da fonte dos dados do GitHub
```

## Integração com a API Pública do GitHub

O serviço `src/services/github.ts` consulta os endpoints públicos sem autenticação para o usuário `Isaias-Morais`:

- `GET https://api.github.com/users/Isaias-Morais`
- `GET https://api.github.com/users/Isaias-Morais/repos?per_page=100&sort=updated`
- `GET https://api.github.com/search/issues?q=author:Isaias-Morais+-user:Isaias-Morais&per_page=30` (best-effort)

Comportamento implementado:
- **Renderização imediata:** a aplicação inicializa instantaneamente com o cache local válido ou com o snapshot em `src/data/githubFallback.ts` (`source: 'fallback'`), atualizando em segundo plano sem bloquear a UI.
- **Cache em `localStorage`:** respostas bem-sucedidas ficam em cache por **30 minutos** (`GITHUB_CACHE_TTL_MS`).
- **Tolerância a falhas e rate-limit:** respostas HTTP `403`/`429` ou falhas de rede retornam o snapshot local mesclado de forma segura, sem quebrar a interface nem expor tokens no client-side.

## Variáveis de Ambiente Opcionais

Copie `.env.example` para `.env.local` caso queira ativar o envio HTTP direto do formulário ou exibir um endereço de e-mail público:

```bash
cp .env.example .env.local
```

| Variável | Obrigatória | Descrição |
| --- | --- | --- |
| `VITE_CONTACT_EMAIL` | Não | E-mail exibido na seção de Contato e usado no botão `mailto:`. Se omitido, o site orienta o contato via formulário ou LinkedIn. |
| `VITE_CONTACT_FORM_ENDPOINT` | Não | URL `POST` (ex.: Formspree ou Web3Forms) para envio real do formulário. Se omitida, o formulário valida os dados localmente e permite copiar a mensagem formatada com 1 clique. |

## Executando Localmente

Pré-requisitos: **Node.js** (LTS ou superior) e **npm**.

```bash
# 1. Instalar dependências
npm install

# 2. Subir servidor de desenvolvimento
npm run dev

# 3. Validar tipagem TypeScript e lint
npx tsc --noEmit
npm run lint

# 4. Gerar build de produção (saída em dist/)
npm run build

# 5. Pré-visualizar o build gerado
npm run preview
```

> **Nota para Windows PowerShell:** se a política de execução (`ExecutionPolicy`) bloquear `npm.ps1`, utilize `npm.cmd` e `npx.cmd` (ex.: `npm.cmd install`, `npm.cmd run build`). Em ambientes corporativos com certificado raiz local no Node.js, execute com `NODE_OPTIONS="--use-system-ca"` durante a instalação de pacotes.

## Publicação (Deploy)

O projeto gera uma aplicação estática em `dist/` via `npm run build` (`tsc -b && vite build`).

### Vercel
1. Importe o repositório no painel da Vercel.
2. Framework Preset: **Vite** (`Build Command`: `npm run build`, `Output Directory`: `dist`).
3. Opcionalmente configure `VITE_CONTACT_EMAIL` e `VITE_CONTACT_FORM_ENDPOINT` em *Environment Variables*.
4. Clique em **Deploy**.

### Netlify
1. Conecte o repositório no Netlify (*Add new site -> Import an existing project*).
2. Defina `Build command: npm run build` e `Publish directory: dist`.
3. Adicione as variáveis opcionais em *Site configuration -> Environment variables* e publique.

### GitHub Pages
1. Se publicar em um subcaminho de repositório (`https://<usuario>.github.io/<repo>/`), defina `base: '/<repo>/'` em `vite.config.ts` (para domínio customizado ou `<usuario>.github.io`, mantenha `base: '/'`).
2. Execute `npm run build` e publique o conteúdo da pasta `dist/` via GitHub Actions (`actions/deploy-pages`) ou branch `gh-pages`.
