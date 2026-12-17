import { useMemo, useState } from 'react';
import {
  Bot,
  Code2,
  Database,
  Layers,
  Server,
  Terminal,
  Wrench,
} from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import type { SkillCategory, SkillItem } from '../types/portfolio';

export interface TechStackProps {
  categories: SkillCategory[];
}

const LEVEL_LABELS: Record<NonNullable<SkillItem['level']>, string> = {
  core: 'Base principal',
  proficient: 'Uso recorrente',
  familiar: 'Apoio / UI',
};

function CategoryIcon({
  icon,
  className,
}: {
  icon?: SkillCategory['icon'];
  className?: string;
}) {
  switch (icon) {
    case 'server':
      return <Server className={className} aria-hidden="true" />;
    case 'database':
      return <Database className={className} aria-hidden="true" />;
    case 'bot':
      return <Bot className={className} aria-hidden="true" />;
    case 'terminal':
      return <Terminal className={className} aria-hidden="true" />;
    case 'layers':
      return <Layers className={className} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={className} aria-hidden="true" />;
    default:
      return <Code2 className={className} aria-hidden="true" />;
  }
}

function TechIcon({
  name,
  categoryIcon,
}: {
  name: string;
  categoryIcon?: SkillCategory['icon'];
}) {
  const key = name.trim().toLowerCase();

  if (key.includes('python')) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-4 w-4"
      >
        <path d="M12 3c-3 0-4.5 1.2-4.5 3.2V8h5v1.5H6.2C4.3 9.5 3 11 3 13.5S4.2 17 6 17h1.5v-2.2c0-1.9 1.5-3.3 3.5-3.3h4c1.5 0 2.5-1 2.5-2.5V6.2C17.5 4.2 15.6 3 12 3Z" />
        <path d="M12 21c3 0 4.5-1.2 4.5-3.2V16h-5v-1.5h6.3c1.9 0 3.2-1.5 3.2-4s-1.2-3.5-3-3.5H16.5v2.2c0 1.9-1.5 3.3-3.5 3.3H9c-1.5 0-2.5 1-2.5 2.5v2.8C6.5 19.8 8.4 21 12 21Z" />
      </svg>
    );
  }

  if (key.includes('fastapi')) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-4 w-4"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M13 7 8.5 13H12l-1 4 4.5-6H12l1-4Z" />
      </svg>
    );
  }

  if (key.includes('pydantic')) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-4 w-4"
      >
        <path d="M7 4h10l3 4-8 12L4 8l3-4Z" />
        <path d="m9 11 2 2 4-4" />
      </svg>
    );
  }

  if (key.includes('postgres') || key.includes('sqlite') || key.includes('sqlalchemy')) {
    return <Database className="h-4 w-4" aria-hidden="true" />;
  }

  if (key === 'git') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-4 w-4"
      >
        <circle cx="6" cy="6" r="2.5" />
        <circle cx="18" cy="8" r="2.5" />
        <circle cx="6" cy="18" r="2.5" />
        <path d="M6 8.5v7" />
        <path d="M8.5 6.5c4.5 0 7 .8 7 1.5" />
      </svg>
    );
  }

  if (key.includes('github')) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="h-4 w-4"
      >
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
      </svg>
    );
  }

  if (key.includes('docker')) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-4 w-4"
      >
        <path d="M5 10h3v3H5zM9 10h3v3H9zM13 10h3v3h-3zM9 6h3v3H9zM13 6h3v3h-3z" />
        <path d="M3 13.5c0 4 3 6.5 8 6.5 5.5 0 9-2.5 10-6.5h-2.5" />
      </svg>
    );
  }

  if (key.includes('linux')) {
    return <Terminal className="h-4 w-4" aria-hidden="true" />;
  }

  if (key.includes('javascript') || key.includes('html') || key.includes('css')) {
    return <Code2 className="h-4 w-4" aria-hidden="true" />;
  }

  return <CategoryIcon icon={categoryIcon} className="h-4 w-4" />;
}

export function TechStack({ categories }: TechStackProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');

  const visibleCategories = useMemo(() => {
    if (selectedCategoryId === 'all') {
      return categories;
    }
    return categories.filter((category) => category.id === selectedCategoryId);
  }, [categories, selectedCategoryId]);

  const flatItems = useMemo(
    () =>
      visibleCategories.flatMap((category) =>
        category.items.map((item) => ({
          ...item,
          categoryId: category.id,
          categoryTitle: category.title,
          categoryIcon: category.icon,
        })),
      ),
    [visibleCategories],
  );

  return (
    <section
      id="stack"
      ref={ref}
      aria-labelledby="stack-heading"
      className="border-b border-[var(--border-subtle)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          className={`reveal flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${
            isVisible ? 'reveal-visible' : ''
          }`}
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
              02 // Stack & Tecnologias
            </p>
            <h2
              id="stack-heading"
              className="mt-2 text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl"
            >
              Ferramentas aplicadas no dia a dia
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Tecnologias utilizadas nos projetos autorais, estudos de arquitetura e
              fluxos de desenvolvimento.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar tecnologias por categoria"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategoryId === 'all'}
              onClick={() => setSelectedCategoryId('all')}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors duration-150 sm:text-sm ${
                selectedCategoryId === 'all'
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
              }`}
            >
              Todas
            </button>

            {categories.map((category) => {
              const isSelected = selectedCategoryId === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategoryId(category.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors duration-150 sm:text-sm ${
                    isSelected
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <CategoryIcon icon={category.icon} className="h-3.5 w-3.5" />
                  <span>{category.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          role="tabpanel"
          className={`reveal reveal-delay-1 mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 ${
            isVisible ? 'reveal-visible' : ''
          }`}
        >
          {flatItems.map((item) => (
            <article
              key={`${item.categoryId}-${item.name}`}
              className="group flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors duration-150 hover:border-[var(--border-strong)]"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--accent-primary)] transition-colors group-hover:border-[var(--border-strong)]">
                      <TechIcon
                        name={item.name}
                        categoryIcon={item.categoryIcon}
                      />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                        {item.name}
                      </h3>
                      <p className="font-mono text-[11px] text-[var(--text-muted)]">
                        {item.categoryTitle}
                      </p>
                    </div>
                  </div>

                  {item.level && (
                    <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                      {LEVEL_LABELS[item.level]}
                    </span>
                  )}
                </div>

                {item.context && (
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.context}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
