import { CheckCircle2, GraduationCap, Laptop, Server } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import type { ProfileData } from '../types/portfolio';

export interface AboutProps {
  profile: ProfileData;
}

export function About({ profile }: AboutProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="sobre"
      ref={ref}
      aria-labelledby="about-heading"
      className="border-b border-[var(--border-subtle)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className={`reveal ${isVisible ? 'reveal-visible' : ''}`}>
          <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
            01 // Sobre
          </p>
          <h2
            id="about-heading"
            className="mt-2 max-w-2xl text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl"
          >
            Trajetória técnica, base acadêmica e foco em arquitetura backend.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div
            className={`reveal reveal-delay-1 space-y-5 lg:col-span-7 ${
              isVisible ? 'reveal-visible' : ''
            }`}
          >
            {profile.aboutParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-[var(--text-secondary)]"
              >
                {paragraph}
              </p>
            ))}

            {profile.principles && profile.principles.length > 0 && (
              <div className="pt-4">
                <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  Filosofia de desenvolvimento
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {profile.principles.map((principle) => (
                    <li
                      key={principle}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                        aria-hidden="true"
                      />
                      <span>{principle}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div
            className={`reveal reveal-delay-2 space-y-4 lg:col-span-5 ${
              isVisible ? 'reveal-visible' : ''
            }`}
          >
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--accent-primary)]">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-xs text-[var(--text-muted)]">
                      Formação acadêmica
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[var(--text-primary)]">
                      Engenharia de Software — Estácio de Sá
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                      Graduação em andamento com foco em engenharia de sistemas e
                      qualidade de código.
                    </p>
                  </div>
                </div>

                <div className="border-t border-[var(--border-subtle)] pt-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--accent-primary)]">
                      <Server className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-mono text-xs text-[var(--text-muted)]">
                        Especialidade principal
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-[var(--text-primary)]">
                        Backend Python & APIs REST
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                        Arquitetura em camadas, persistência relacional e automação
                        assíncrona.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-[var(--border-subtle)] pt-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--status-available)]">
                      <Laptop className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-mono text-xs text-[var(--text-muted)]">
                        Atuação e disponibilidade
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-[var(--text-primary)]">
                        {profile.availability.label}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                        {profile.location} · Aberto a vagas júnior, estágio e
                        projetos backend.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {profile.highlights.length > 0 && (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {profile.highlights.map((highlight) => (
                  <div
                    key={highlight.label}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 transition-colors duration-150 hover:border-[var(--border-strong)]"
                  >
                    <p className="font-mono text-xs font-semibold text-[var(--text-primary)]">
                      {highlight.label}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {highlight.description}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
