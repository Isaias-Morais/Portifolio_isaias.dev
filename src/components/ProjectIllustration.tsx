import { useId } from 'react';
import type { ProjectIllustrationType } from '../types/portfolio';

export interface ProjectIllustrationProps {
  type: ProjectIllustrationType;
  projectTitle?: string;
  className?: string;
}

interface DiagramColors {
  surface: string;
  elevated: string;
  border: string;
  borderSubtle: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  accent: string;
  accentSoft: string;
  status: string;
}

const COLORS: DiagramColors = {
  surface: 'var(--bg-surface)',
  elevated: 'var(--bg-surface-elevated)',
  border: 'var(--border-strong)',
  borderSubtle: 'var(--border-subtle)',
  text: 'var(--text-primary)',
  textSecondary: 'var(--text-secondary)',
  textMuted: 'var(--text-muted)',
  accent: 'var(--accent-primary)',
  accentSoft: 'var(--accent-soft)',
  status: 'var(--status-available)',
};

function DiagramNode({
  x,
  y,
  w,
  h,
  label,
  sublabel,
  highlighted = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sublabel?: string;
  highlighted?: boolean;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={6}
        fill={highlighted ? COLORS.accentSoft : COLORS.surface}
        stroke={highlighted ? COLORS.accent : COLORS.border}
        strokeWidth={highlighted ? 1.4 : 1.1}
      />
      <text
        x={x + w / 2}
        y={sublabel ? y + h / 2 - 4 : y + h / 2 + 3.5}
        textAnchor="middle"
        fill={COLORS.text}
        fontSize={10.5}
        fontWeight={600}
        fontFamily="var(--font-mono)"
      >
        {label}
      </text>
      {sublabel ? (
        <text
          x={x + w / 2}
          y={y + h / 2 + 10}
          textAnchor="middle"
          fill={COLORS.textMuted}
          fontSize={8.5}
          fontFamily="var(--font-mono)"
        >
          {sublabel}
        </text>
      ) : null}
    </g>
  );
}

function PresencePwaDiagram({ markerId }: { markerId: string }) {
  return (
    <g>
      <text
        x={20}
        y={24}
        fill={COLORS.textMuted}
        fontSize={8.5}
        fontFamily="var(--font-mono)"
        letterSpacing="0.06em"
      >
        MUTUAL_PRESENCE // FASTAPI + POSTGRESQL 16 + PWA
      </text>

      {/* PWA 2P */}
      <DiagramNode x={20} y={54} w={80} h={52} label="PWA 2P" sublabel="QR 20s / Code" />
      <line
        x1={100}
        y1={80}
        x2={116}
        y2={80}
        stroke={COLORS.accent}
        strokeWidth={1.3}
        markerEnd={`url(#${markerId})`}
      />

      {/* FastAPI */}
      <DiagramNode
        x={118}
        y={54}
        w={88}
        h={52}
        label="FastAPI"
        sublabel="Argon2id · CSRF"
        highlighted
      />
      <line
        x1={206}
        y1={80}
        x2={222}
        y2={80}
        stroke={COLORS.accent}
        strokeWidth={1.3}
        markerEnd={`url(#${markerId})`}
      />

      {/* Modules */}
      <DiagramNode
        x={224}
        y={54}
        w={88}
        h={52}
        label="Modules"
        sublabel="Idempotency"
        highlighted
      />
      <line
        x1={312}
        y1={80}
        x2={328}
        y2={80}
        stroke={COLORS.accent}
        strokeWidth={1.3}
        markerEnd={`url(#${markerId})`}
      />

      {/* PostgreSQL 16 */}
      <DiagramNode x={330} y={54} w={70} h={52} label="PGSQL 16" sublabel="FOR UPDATE" />

      {/* Bottom status bar */}
      <rect
        x={20}
        y={132}
        width={380}
        height={24}
        rx={5}
        fill={COLORS.elevated}
        stroke={COLORS.borderSubtle}
        strokeWidth={1}
      />
      <circle cx={32} cy={144} r={3} fill={COLORS.status} />
      <text
        x={42}
        y={147}
        fill={COLORS.textSecondary}
        fontSize={8.5}
        fontFamily="var(--font-mono)"
      >
        Docker Single Container · Alembic · WCAG AA · Pytest / Vitest / k6
      </text>
    </g>
  );
}

function DeliveryPlatformDiagram({ markerId }: { markerId: string }) {
  return (
    <g>
      {/* Top label */}
      <text
        x={20}
        y={24}
        fill={COLORS.textMuted}
        fontSize={8.5}
        fontFamily="var(--font-mono)"
        letterSpacing="0.06em"
      >
        LAYERED_ARCHITECTURE // FASTAPI + POSTGRESQL
      </text>

      {/* Client PWA */}
      <DiagramNode x={20} y={54} w={74} h={52} label="PWA" sublabel="JS / HTML" />
      <line
        x1={94}
        y1={80}
        x2={114}
        y2={80}
        stroke={COLORS.accent}
        strokeWidth={1.3}
        markerEnd={`url(#${markerId})`}
      />

      {/* Routers + Security */}
      <DiagramNode
        x={116}
        y={44}
        w={88}
        h={34}
        label="Routers"
        sublabel="/dashboard/*"
        highlighted
      />
      <DiagramNode
        x={116}
        y={86}
        w={88}
        h={32}
        label="JWT HS256"
        sublabel="Pydantic v2"
      />
      <line
        x1={204}
        y1={61}
        x2={224}
        y2={74}
        stroke={COLORS.border}
        strokeWidth={1.2}
        markerEnd={`url(#${markerId})`}
      />
      <line
        x1={204}
        y1={102}
        x2={224}
        y2={86}
        stroke={COLORS.border}
        strokeWidth={1.2}
        markerEnd={`url(#${markerId})`}
      />

      {/* Service + Repository */}
      <DiagramNode
        x={226}
        y={54}
        w={88}
        h={52}
        label="Service"
        sublabel="Repository"
        highlighted
      />
      <line
        x1={314}
        y1={80}
        x2={332}
        y2={80}
        stroke={COLORS.accent}
        strokeWidth={1.3}
        markerEnd={`url(#${markerId})`}
      />

      {/* PostgreSQL */}
      <DiagramNode x={334} y={54} w={66} h={52} label="PGSQL" sublabel="ORM 2.0" />

      {/* Bottom status bar */}
      <rect
        x={20}
        y={132}
        width={380}
        height={24}
        rx={5}
        fill={COLORS.elevated}
        stroke={COLORS.borderSubtle}
        strokeWidth={1}
      />
      <circle cx={32} cy={144} r={3} fill={COLORS.status} />
      <text
        x={42}
        y={147}
        fill={COLORS.textSecondary}
        fontSize={8.5}
        fontFamily="var(--font-mono)"
      >
        Motoboy · Manutenção · Abastecimento · E2E Playwright
      </text>
    </g>
  );
}

function AutomationAgentDiagram({ markerId }: { markerId: string }) {
  return (
    <g>
      <text
        x={20}
        y={24}
        fill={COLORS.textMuted}
        fontSize={8.5}
        fontFamily="var(--font-mono)"
        letterSpacing="0.06em"
      >
        ASYNC_PIPELINE // 7 SOURCES -&gt; AI -&gt; PDF / TELEGRAM
      </text>

      {/* Sources */}
      <DiagramNode x={20} y={48} w={86} h={56} label="7 Fontes" sublabel="httpx async" />
      <line
        x1={106}
        y1={76}
        x2={126}
        y2={76}
        stroke={COLORS.accent}
        strokeWidth={1.3}
        markerEnd={`url(#${markerId})`}
      />

      {/* AI Match */}
      <DiagramNode
        x={128}
        y={48}
        w={96}
        h={56}
        label="AI Scorer"
        sublabel="Gemini/OR"
        highlighted
      />

      {/* Branch lines */}
      <path
        d="M 224 64 L 248 64 L 248 52 L 266 52"
        fill="none"
        stroke={COLORS.accent}
        strokeWidth={1.3}
        markerEnd={`url(#${markerId})`}
      />
      <path
        d="M 224 88 L 248 88 L 248 106 L 266 106"
        fill="none"
        stroke={COLORS.border}
        strokeWidth={1.2}
        markerEnd={`url(#${markerId})`}
      />

      {/* PDF -> Telegram */}
      <DiagramNode x={268} y={36} w={62} h={34} label="PDF A4" sublabel="fpdf2" />
      <line
        x1={330}
        y1={53}
        x2={346}
        y2={53}
        stroke={COLORS.accent}
        strokeWidth={1.3}
        markerEnd={`url(#${markerId})`}
      />
      <DiagramNode x={348} y={36} w={52} h={34} label="TG" sublabel="Bot" highlighted />

      {/* SQLite Dedupe */}
      <DiagramNode x={268} y={88} w={132} h={34} label="SQLite State" sublabel="dedupe &amp; cache" />

      {/* Footer note */}
      <text
        x={20}
        y={148}
        fill={COLORS.textSecondary}
        fontSize={8.5}
        fontFamily="var(--font-mono)"
      >
        Python 3.12+ · Pydantic · Fallback OpenRouter · unittest
      </text>
    </g>
  );
}

function ApiArchitectureDiagram({ markerId }: { markerId: string }) {
  return (
    <g>
      <text
        x={20}
        y={24}
        fill={COLORS.textMuted}
        fontSize={8.5}
        fontFamily="var(--font-mono)"
        letterSpacing="0.06em"
      >
        REST_FLOW // LIGHTWEIGHT FASTAPI + SQLITE
      </text>

      {/* Client */}
      <DiagramNode x={20} y={58} w={78} h={50} label="HTTP" sublabel="JSON / REST" />
      <line
        x1={98}
        y1={83}
        x2={122}
        y2={83}
        stroke={COLORS.accent}
        strokeWidth={1.3}
        markerEnd={`url(#${markerId})`}
      />

      {/* Endpoints */}
      <DiagramNode
        x={124}
        y={44}
        w={124}
        h={34}
        label="/pedidos"
        sublabel="Enum StatusPedidos"
        highlighted
      />
      <DiagramNode x={124} y={88} w={124} h={34} label="/motoboy" sublabel="CRUD Entregadores" />

      {/* Connectors to SQLite */}
      <path
        d="M 248 61 L 278 61 L 278 76 L 302 76"
        fill="none"
        stroke={COLORS.accent}
        strokeWidth={1.3}
        markerEnd={`url(#${markerId})`}
      />
      <path
        d="M 248 105 L 278 105 L 278 90 L 302 90"
        fill="none"
        stroke={COLORS.border}
        strokeWidth={1.2}
        markerEnd={`url(#${markerId})`}
      />

      {/* SQLite */}
      <DiagramNode x={304} y={56} w={96} h={54} label="SQLite" sublabel="Local Store" />

      <text
        x={20}
        y={148}
        fill={COLORS.textSecondary}
        fontSize={8.5}
        fontFamily="var(--font-mono)"
      >
        Validação de fluxo · Modelagem de pedidos e entregadores
      </text>
    </g>
  );
}

function AiAssistantDiagram({ markerId }: { markerId: string }) {
  return (
    <g>
      <text
        x={20}
        y={24}
        fill={COLORS.textMuted}
        fontSize={8.5}
        fontFamily="var(--font-mono)"
        letterSpacing="0.06em"
      >
        MODULAR_DISPATCHER // COMMANDS &amp; INTEGRATIONS
      </text>

      {/* Input */}
      <DiagramNode x={20} y={58} w={74} h={48} label="Input" sublabel="Comandos" />
      <line
        x1={94}
        y1={82}
        x2={116}
        y2={82}
        stroke={COLORS.accent}
        strokeWidth={1.3}
        markerEnd={`url(#${markerId})`}
      />

      {/* Dispatcher */}
      <DiagramNode
        x={118}
        y={48}
        w={116}
        h={68}
        label="Dispatcher"
        sublabel="Core Modular"
        highlighted
      />

      {/* Fan out */}
      <path
        d="M 234 64 L 258 64 L 258 50 L 278 50"
        fill="none"
        stroke={COLORS.accent}
        strokeWidth={1.3}
        markerEnd={`url(#${markerId})`}
      />
      <line
        x1={234}
        y1={82}
        x2={278}
        y2={82}
        stroke={COLORS.border}
        strokeWidth={1.2}
        markerEnd={`url(#${markerId})`}
      />
      <path
        d="M 234 100 L 258 100 L 258 114 L 278 114"
        fill="none"
        stroke={COLORS.border}
        strokeWidth={1.2}
        markerEnd={`url(#${markerId})`}
      />

      <DiagramNode x={280} y={36} w={120} h={26} label="FastAPI Core" />
      <DiagramNode x={280} y={69} w={120} h={26} label="Módulos" />
      <DiagramNode x={280} y={102} w={120} h={26} label="Integrações" />

      <text
        x={20}
        y={148}
        fill={COLORS.textSecondary}
        fontSize={8.5}
        fontFamily="var(--font-mono)"
      >
        Python · FastAPI · Arquitetura extensível por handlers
      </text>
    </g>
  );
}

function CliToolingDiagram({ markerId }: { markerId: string }) {
  return (
    <g>
      <text
        x={20}
        y={24}
        fill={COLORS.textMuted}
        fontSize={8.5}
        fontFamily="var(--font-mono)"
        letterSpacing="0.06em"
      >
        CLI_WORKFLOW // MODULAR COMMAND EXECUTION
      </text>
      <DiagramNode x={20} y={56} w={92} h={50} label="CLI Args" sublabel="Parser" />
      <line
        x1={112}
        y1={81}
        x2={144}
        y2={81}
        stroke={COLORS.accent}
        strokeWidth={1.3}
        markerEnd={`url(#${markerId})`}
      />
      <DiagramNode
        x={146}
        y={56}
        w={124}
        h={50}
        label="Core Engine"
        sublabel="Async Tasks"
        highlighted
      />
      <line
        x1={270}
        y1={81}
        x2={302}
        y2={81}
        stroke={COLORS.accent}
        strokeWidth={1.3}
        markerEnd={`url(#${markerId})`}
      />
      <DiagramNode x={304} y={56} w={96} h={50} label="Output" sublabel="Logs / State" />
    </g>
  );
}

function GenericArchitectureDiagram({ markerId }: { markerId: string }) {
  return (
    <g>
      <text
        x={20}
        y={24}
        fill={COLORS.textMuted}
        fontSize={8.5}
        fontFamily="var(--font-mono)"
        letterSpacing="0.06em"
      >
        SYSTEM_TOPOLOGY // DATA &amp; SERVICE FLOW
      </text>
      <DiagramNode x={20} y={56} w={94} h={50} label="Ingest" sublabel="Input" />
      <line
        x1={114}
        y1={81}
        x2={146}
        y2={81}
        stroke={COLORS.accent}
        strokeWidth={1.3}
        markerEnd={`url(#${markerId})`}
      />
      <DiagramNode
        x={148}
        y={56}
        w={120}
        h={50}
        label="Processor"
        sublabel="Validation"
        highlighted
      />
      <line
        x1={268}
        y1={81}
        x2={300}
        y2={81}
        stroke={COLORS.accent}
        strokeWidth={1.3}
        markerEnd={`url(#${markerId})`}
      />
      <DiagramNode x={302} y={56} w={98} h={50} label="Persist" sublabel="Storage" />
    </g>
  );
}

/**
 * Minimalist technical architecture SVG diagram tailored per project type.
 * Uses CSS custom properties so it adapts cleanly between Dark and Light modes.
 */
export function ProjectIllustration({
  type,
  projectTitle,
  className = '',
}: ProjectIllustrationProps) {
  const uid = useId().replace(/:/g, '');
  const gridId = `grid-${uid}`;
  const arrowId = `arrow-${uid}`;

  const renderDiagram = () => {
    switch (type) {
      case 'presence-pwa':
        return <PresencePwaDiagram markerId={arrowId} />;
      case 'delivery-platform':
        return <DeliveryPlatformDiagram markerId={arrowId} />;
      case 'automation-agent':
        return <AutomationAgentDiagram markerId={arrowId} />;
      case 'api-architecture':
        return <ApiArchitectureDiagram markerId={arrowId} />;
      case 'ai-assistant':
        return <AiAssistantDiagram markerId={arrowId} />;
      case 'cli-tooling':
        return <CliToolingDiagram markerId={arrowId} />;
      case 'data-pipeline':
      default:
        return <GenericArchitectureDiagram markerId={arrowId} />;
    }
  };

  return (
    <div
      className={`relative overflow-hidden rounded-lg border ${className}`}
      style={{
        backgroundColor: 'var(--bg-primary)',
        borderColor: 'var(--border-subtle)',
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 420 168"
        className="block w-full h-auto select-none"
        role="presentation"
        aria-label={projectTitle ? `Diagrama arquitetural: ${projectTitle}` : undefined}
      >
        <defs>
          <pattern id={gridId} width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.85" fill={COLORS.borderSubtle} />
          </pattern>
          <marker
            id={arrowId}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5.5"
            markerHeight="5.5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill={COLORS.accent} />
          </marker>
        </defs>

        <rect width="420" height="168" fill={`url(#${gridId})`} />
        {renderDiagram()}
      </svg>
    </div>
  );
}
