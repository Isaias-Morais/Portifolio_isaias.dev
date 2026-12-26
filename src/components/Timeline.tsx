import {
  Briefcase,
  Building2,
  CheckCircle2,
  FolderGit2,
  GitCommitHorizontal,
  GraduationCap,
  Users,
} from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import type { TimelineEntry } from '../types/portfolio';

export interface TimelineProps {
  entries: TimelineEntry[];
  educationSummary?: string;
}

interface KindMetadata {
  label: string;
  icon: typeof GraduationCap;
}

const KIND_META: Record<TimelineEntry['kind'], KindMetadata> = {
  education: {
    label: 'Formação',
    icon: GraduationCap,
  },
  project: {
    label: 'Projeto',
    icon: FolderGit2,
  },
  collaboration: {
    label: 'Colaboração',
    icon: Users,
  },
  milestone: {
    label: 'Marco técnico',
    icon: GitCommitHorizontal,
  },
  experience: {
    label: 'Experiência',
    icon: Briefcase,
  },
};

interface TimelineItemProps {
  entry: TimelineEntry;
  index: number;
  isLast: boolean;
}

function TimelineItem({ entry, index, isLast }: TimelineItemProps) {
  const { ref, isVisible } = useScrollReveal<HTMLLIElement>({ threshold: 0.1 });
  const meta = KIND_META[entry.kind];
  const Icon = meta.icon;
  const isEducation = entry.kind === 'education';
  const delayClass =
    index % 3 === 1 ? 'reveal-delay-1' : index % 3 === 2 ? 'reveal-delay-2' : '';

  return (
    <li
      ref={ref}
      className={`reveal ${delayClass} ${isVisible ? 'reveal-visible' : ''} relative pl-10 sm:pl-12 ${
        isLast ? 'pb-0' : 'pb-8'
      }`}
    >
      {/* Vertical timeline connector */}
      {!isLast && (
        <span
          aria-hidden="true"
          className="absolute left-[15px] top-8 bottom-0 w-px"
          style={{ backgroundColor: 'var(--border-subtle)' }}
        />
      )}

      {/* Timeline node */}
      <span
        aria-hidden="true"
        className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full border transition-colors"
        style={{
          backgroundColor: isEducation ? 'var(--accent-soft)' : 'var(--bg-surface)',
          borderColor: isEducation ? 'var(--accent-primary)' : 'var(--border-strong)',
          color: isEducation ? 'var(--accent-primary)' : 'var(--text-secondary)',
        }}
      >
        <Icon className="h-4 w-4" strokeWidth={1.75} />
      </span>

      {/* Entry card */}
      <article
        className="rounded-xl border p-5 sm:p-6 transition-colors"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: isEducation ? 'var(--border-strong)' : 'var(--border-subtle)',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 font-mono text-xs font-medium"
              style={{
                backgroundColor: isEducation
                  ? 'var(--accent-soft)'
                  : 'var(--bg-surface-elevated)',
                borderColor: isEducation ? 'var(--accent-primary)' : 'var(--border-subtle)',
                color: isEducation ? 'var(--accent-primary)' : 'var(--text-secondary)',
              }}
            >
              {meta.label}
            </span>

            {entry.organization && (
              <span
                className="inline-flex items-center gap-1.5 text-xs font-medium"
                style={{ color: 'var(--text-secondary)' }}
              >
                <Building2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{entry.organization}</span>
              </span>
            )}
          </div>

          <time
            className="font-mono text-xs"
            style={{ color: 'var(--text-muted)' }}
          >
            {entry.period}
          </time>
        </div>

        <h3
          className="text-base sm:text-lg font-semibold tracking-tight"
          style={{ color: 'var(--text-primary)' }}
        >
          {entry.title}
        </h3>

        <p
          className="mt-2 text-sm leading-relaxed"
          style={{ color: 'var(--text-secondary)' }}
        >
          {entry.description}
        </p>

        {entry.highlights && entry.highlights.length > 0 && (
          <ul className="mt-4 space-y-1.5">
            {entry.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2 text-xs sm:text-sm leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                <CheckCircle2
                  className="mt-0.5 h-3.5 w-3.5 shrink-0"
                  style={{ color: 'var(--accent-primary)' }}
                  aria-hidden="true"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        )}

        {entry.technologies && entry.technologies.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {entry.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md border px-2 py-0.5 font-mono text-[11px]"
                style={{
                  backgroundColor: 'var(--bg-surface-elevated)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-secondary)',
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </article>
    </li>
  );
}

export function Timeline({ entries, educationSummary }: TimelineProps) {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal<HTMLDivElement>();
  const hasEducationEntry = entries.some((entry) => entry.kind === 'education');
  const displayEntries: TimelineEntry[] = hasEducationEntry
    ? entries
    : [
        {
          id: 'education-estacio-fallback',
          period: 'Em andamento',
          title: 'Bacharelado em Engenharia de Software',
          organization: 'Universidade Estácio de Sá',
          kind: 'education',
          description:
            educationSummary ??
            'Formação acadêmica com foco em fundamentos de computação, engenharia de requisitos, modelagem de dados, arquitetura de sistemas e boas práticas de desenvolvimento.',
          technologies: ['Engenharia de Software', 'Estruturas de Dados', 'Banco de Dados'],
        },
        ...entries,
      ];

  return (
    <section
      id="formacao"
      aria-labelledby="timeline-heading"
      className="scroll-mt-24 py-20 sm:py-24 border-t"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="mx-auto max-w-5xl px-6">
        <div
          ref={headerRef}
          className={`reveal ${headerVisible ? 'reveal-visible' : ''} max-w-2xl mb-12`}
        >
          <p
            className="font-mono text-xs uppercase tracking-widest mb-3"
            style={{ color: 'var(--accent-primary)' }}
          >
            Formação &amp; Evolução
          </p>
          <h2
            id="timeline-heading"
            className="text-2xl sm:text-3xl font-semibold tracking-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            Base acadêmica e marcos técnicos
          </h2>
          <p
            className="mt-3 text-sm sm:text-base leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            {educationSummary ??
              'Graduação em Engenharia de Software na Estácio de Sá combinada com evolução contínua em APIs Python, automação e contribuições open source.'}
          </p>
        </div>

        <ol className="relative m-0 list-none p-0">
          {displayEntries.map((entry, index) => (
            <TimelineItem
              key={entry.id}
              entry={entry}
              index={index}
              isLast={index === displayEntries.length - 1}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}

export default Timeline;
