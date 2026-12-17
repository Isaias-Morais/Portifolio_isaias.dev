import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import type { ProfileData } from '../types/portfolio';

export interface ContactProps {
  profile: ProfileData;
}

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'local-ready' | 'error';

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getFormEndpoint(): string {
  const raw: unknown = import.meta.env.VITE_CONTACT_FORM_ENDPOINT;
  return typeof raw === 'string' ? raw.trim() : '';
}

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Informe seu nome (mínimo de 2 caracteres).';
  }

  const trimmedEmail = values.email.trim();
  if (!trimmedEmail) {
    errors.email = 'Informe um endereço de e-mail para retorno.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Informe um endereço de e-mail válido.';
  }

  if (values.subject.trim().length < 3) {
    errors.subject = 'Informe um assunto (mínimo de 3 caracteres).';
  }

  if (values.message.trim().length < 10) {
    errors.message = 'Escreva uma mensagem com pelo menos 10 caracteres.';
  }

  return errors;
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below when Clipboard API is restricted.
    }
  }

  if (typeof document === 'undefined') {
    return false;
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();

  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    document.body.removeChild(textarea);
  }
}

function formatMessageForClipboard(values: FormValues): string {
  return [
    `Nome: ${values.name.trim()}`,
    `E-mail: ${values.email.trim()}`,
    `Assunto: ${values.subject.trim()}`,
    '',
    values.message.trim(),
  ].join('\n');
}

interface SocialIconProps {
  className?: string;
}

function GitHubIcon({ className }: SocialIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function LinkedInIcon({ className }: SocialIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

interface FallbackActionsProps {
  copied: boolean;
  onCopy: () => void;
  mailtoHref: string | null;
  linkedinUrl: string;
}

function FallbackActions({ copied, onCopy, mailtoHref, linkedinUrl }: FallbackActionsProps) {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <button
        type="button"
        onClick={onCopy}
        className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-strong)',
          color: copied ? 'var(--status-available)' : 'var(--text-primary)',
        }}
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Copiado!</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Copiar mensagem formatada</span>
          </>
        )}
      </button>

      {mailtoHref ? (
        <a
          href={mailtoHref}
          className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-strong)',
            color: 'var(--text-primary)',
          }}
        >
          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Abrir no cliente de e-mail</span>
        </a>
      ) : (
        linkedinUrl && (
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-strong)',
              color: 'var(--text-primary)',
            }}
          >
            <LinkedInIcon className="h-3.5 w-3.5" />
            <span>Enviar pelo LinkedIn</span>
            <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
          </a>
        )
      )}
    </div>
  );
}

export function Contact({ profile }: ContactProps) {
  const { ref: sectionRef, isVisible: sectionVisible } = useScrollReveal<HTMLDivElement>();
  const baseId = useId();

  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle');
  const [submitErrorMessage, setSubmitErrorMessage] = useState<string>('');
  const [submittedSnapshot, setSubmittedSnapshot] = useState<FormValues | null>(null);
  const [copiedTarget, setCopiedTarget] = useState<'email' | 'message' | null>(null);

  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const githubLink = profile.links.find((link) => link.kind === 'github');
  const linkedinLink = profile.links.find((link) => link.kind === 'linkedin');
  const emailLink = profile.links.find((link) => link.kind === 'email');

  const githubUrl =
    githubLink?.url ??
    (profile.githubUsername ? `https://github.com/${profile.githubUsername}` : '');
  const linkedinUrl = linkedinLink?.url ?? '';

  const rawProfileEmail = typeof profile.email === 'string' ? profile.email.trim() : '';
  const rawLinkEmail = emailLink?.url
    ? emailLink.url.replace(/^mailto:/i, '').trim()
    : '';
  const contactEmail = rawProfileEmail || rawLinkEmail || null;

  const formEndpoint = getFormEndpoint();

  const triggerCopiedFeedback = (target: 'email' | 'message') => {
    setCopiedTarget(target);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedTarget(null);
      copyTimerRef.current = null;
    }, 2500);
  };

  const handleCopyEmail = async () => {
    if (!contactEmail) {
      return;
    }
    const copied = await copyTextToClipboard(contactEmail);
    if (copied) {
      triggerCopiedFeedback('email');
    }
  };

  const handleCopyFormattedMessage = async () => {
    const source = submittedSnapshot ?? values;
    const copied = await copyTextToClipboard(formatMessageForClipboard(source));
    if (copied) {
      triggerCopiedFeedback('message');
    }
  };

  const handleFieldChange = (field: keyof FormValues, nextValue: string) => {
    const nextValues = { ...values, [field]: nextValue };
    setValues(nextValues);

    if (errors[field]) {
      const nextErrors = validateForm(nextValues);
      setErrors((prev) => ({
        ...prev,
        [field]: nextErrors[field],
      }));
    }

    if (submitStatus === 'error' || submitStatus === 'local-ready' || submitStatus === 'success') {
      setSubmitStatus('idle');
      setSubmitErrorMessage('');
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validateForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const sanitizedPayload: FormValues = {
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    };

    if (!formEndpoint) {
      setSubmittedSnapshot(sanitizedPayload);
      setSubmitStatus('local-ready');
      setSubmitErrorMessage('');
      return;
    }

    setSubmitStatus('submitting');
    setSubmitErrorMessage('');

    try {
      const response = await fetch(formEndpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(sanitizedPayload),
      });

      if (!response.ok) {
        let serverMessage = 'Não foi possível enviar a mensagem no momento.';
        try {
          const data: unknown = await response.json();
          if (
            typeof data === 'object' &&
            data !== null &&
            'error' in data &&
            typeof (data as { error?: unknown }).error === 'string'
          ) {
            serverMessage = (data as { error: string }).error;
          }
        } catch {
          // Keep generic error message when server response is not JSON.
        }
        throw new Error(serverMessage);
      }

      setSubmittedSnapshot(sanitizedPayload);
      setValues(INITIAL_VALUES);
      setErrors({});
      setSubmitStatus('success');
    } catch (error) {
      setSubmittedSnapshot(sanitizedPayload);
      setSubmitStatus('error');
      setSubmitErrorMessage(
        error instanceof Error
          ? error.message
          : 'Erro de conexão ao enviar a mensagem. Tente novamente ou use os canais diretos.',
      );
    }
  };

  const activeMessageSnapshot = submittedSnapshot ?? values;
  const mailtoHref = contactEmail
    ? `mailto:${encodeURIComponent(contactEmail)}?subject=${encodeURIComponent(
        activeMessageSnapshot.subject.trim(),
      )}&body=${encodeURIComponent(
        `Olá Isaías,\n\n${activeMessageSnapshot.message.trim()}\n\n--\n${activeMessageSnapshot.name.trim()} (${activeMessageSnapshot.email.trim()})`,
      )}`
    : null;

  const nameId = `${baseId}-name`;
  const emailId = `${baseId}-email`;
  const subjectId = `${baseId}-subject`;
  const messageId = `${baseId}-message`;

  return (
    <section
      id="contato"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 py-20 sm:py-24 border-t"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div
        ref={sectionRef}
        className={`reveal ${sectionVisible ? 'reveal-visible' : ''} mx-auto max-w-5xl px-6`}
      >
        <div className="max-w-2xl mb-12">
          <p
            className="font-mono text-xs uppercase tracking-widest mb-3"
            style={{ color: 'var(--accent-primary)' }}
          >
            Contato
          </p>
          <h2
            id="contact-heading"
            className="text-2xl sm:text-3xl font-semibold tracking-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            Vamos conversar sobre backend e oportunidades remotas
          </h2>
          <p
            className="mt-3 text-sm sm:text-base leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            Aberto a vagas júnior/estágio em desenvolvimento Backend Python, freelas técnicos e
            trocas sobre arquitetura de APIs.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 items-start">
          {/* Direct channels column */}
          <aside className="lg:col-span-5 space-y-4">
            <div
              className="rounded-xl border p-5 sm:p-6"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span
                  className="font-mono text-xs uppercase tracking-wider"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Canais diretos
                </span>
                {profile.availability?.available && (
                  <span
                    className="inline-flex items-center gap-2 rounded-full border px-2.5 py-0.5 text-xs font-medium"
                    style={{
                      backgroundColor: 'var(--bg-surface-elevated)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: 'var(--status-available)' }}
                    />
                    {profile.availability.label}
                  </span>
                )}
              </div>

              <div className="space-y-3">
                {githubUrl && (
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-lg border px-4 py-3 transition-colors"
                    style={{
                      backgroundColor: 'var(--bg-surface-elevated)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <GitHubIcon
                        className="h-4 w-4 shrink-0 text-[var(--text-primary)]"
                      />
                      <div className="min-w-0">
                        <div
                          className="text-sm font-medium"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {githubLink?.label ?? 'GitHub'}
                        </div>
                        <div
                          className="truncate font-mono text-xs"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {githubLink?.handle ?? `@${profile.githubUsername}`}
                        </div>
                      </div>
                    </div>
                    <ExternalLink
                      className="h-4 w-4 shrink-0 opacity-60 transition-opacity group-hover:opacity-100"
                      style={{ color: 'var(--text-secondary)' }}
                      aria-hidden="true"
                    />
                  </a>
                )}

                {linkedinUrl && (
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-lg border px-4 py-3 transition-colors"
                    style={{
                      backgroundColor: 'var(--bg-surface-elevated)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <LinkedInIcon
                        className="h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                      />
                      <div className="min-w-0">
                        <div
                          className="text-sm font-medium"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {linkedinLink?.label ?? 'LinkedIn'}
                        </div>
                        <div
                          className="truncate font-mono text-xs"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {linkedinLink?.handle ?? 'Perfil profissional'}
                        </div>
                      </div>
                    </div>
                    <ExternalLink
                      className="h-4 w-4 shrink-0 opacity-60 transition-opacity group-hover:opacity-100"
                      style={{ color: 'var(--text-secondary)' }}
                      aria-hidden="true"
                    />
                  </a>
                )}

                {contactEmail ? (
                  <div
                    className="flex items-center justify-between gap-2 rounded-lg border px-4 py-3"
                    style={{
                      backgroundColor: 'var(--bg-surface-elevated)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <a
                      href={`mailto:${contactEmail}`}
                      className="flex items-center gap-3 min-w-0 flex-1"
                    >
                      <Mail
                        className="h-4 w-4 shrink-0"
                        style={{ color: 'var(--text-primary)' }}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <div
                          className="text-sm font-medium"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          E-mail
                        </div>
                        <div
                          className="truncate font-mono text-xs"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {contactEmail}
                        </div>
                      </div>
                    </a>

                    <button
                      type="button"
                      onClick={() => void handleCopyEmail()}
                      aria-label="Copiar endereço de e-mail"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-md border px-2.5 py-1.5 font-mono text-xs font-medium cursor-pointer transition-colors"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border-strong)',
                        color:
                          copiedTarget === 'email'
                            ? 'var(--status-available)'
                            : 'var(--text-primary)',
                      }}
                    >
                      {copiedTarget === 'email' ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copiado!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copiar</span>
                        </>
                      )}
                    </button>
                  </div>
                ) : (
                  <div
                    className="rounded-lg border px-4 py-3"
                    style={{
                      backgroundColor: 'var(--bg-surface-elevated)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <div className="flex items-start gap-3">
                      <Mail
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: 'var(--text-muted)' }}
                        aria-hidden="true"
                      />
                      <div>
                        <div
                          className="text-sm font-medium"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          E-mail sob demanda
                        </div>
                        <p
                          className="mt-1 text-xs leading-relaxed"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          Para evitar spam em repositório público, o contato direto é feito pelo
                          formulário ao lado ou via mensagem no LinkedIn.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {profile.location && (
                <div
                  className="mt-4 pt-4 border-t flex items-center gap-2 text-xs"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-muted)',
                  }}
                >
                  <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{profile.location} · Trabalho remoto</span>
                </div>
              )}
            </div>
          </aside>

          {/* Contact form column */}
          <div className="lg:col-span-7">
            <form
              noValidate
              onSubmit={(event) => void handleSubmit(event)}
              className="rounded-xl border p-5 sm:p-6 space-y-4"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor={nameId}
                    className="block text-xs font-medium mb-1.5"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    Nome
                  </label>
                  <input
                    id={nameId}
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={values.name}
                    onChange={(event) => handleFieldChange('name', event.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? `${nameId}-error` : undefined}
                    placeholder="Seu nome"
                    className="w-full rounded-lg border px-3 py-2 text-sm outline-none transition-colors"
                    style={{
                      backgroundColor: 'var(--bg-primary)',
                      borderColor: errors.name ? '#EF4444' : 'var(--border-strong)',
                      color: 'var(--text-primary)',
                    }}
                  />
                  {errors.name && (
                    <p
                      id={`${nameId}-error`}
                      role="alert"
                      className="mt-1.5 text-xs text-red-500"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor={emailId}
                    className="block text-xs font-medium mb-1.5"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    E-mail
                  </label>
                  <input
                    id={emailId}
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={values.email}
                    onChange={(event) => handleFieldChange('email', event.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? `${emailId}-error` : undefined}
                    placeholder="voce@empresa.com"
                    className="w-full rounded-lg border px-3 py-2 text-sm outline-none transition-colors"
                    style={{
                      backgroundColor: 'var(--bg-primary)',
                      borderColor: errors.email ? '#EF4444' : 'var(--border-strong)',
                      color: 'var(--text-primary)',
                    }}
                  />
                  {errors.email && (
                    <p
                      id={`${emailId}-error`}
                      role="alert"
                      className="mt-1.5 text-xs text-red-500"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor={subjectId}
                  className="block text-xs font-medium mb-1.5"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Assunto
                </label>
                <input
                  id={subjectId}
                  name="subject"
                  type="text"
                  required
                  value={values.subject}
                  onChange={(event) => handleFieldChange('subject', event.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? `${subjectId}-error` : undefined}
                  placeholder="Oportunidade Backend Python, projeto ou networking"
                  className="w-full rounded-lg border px-3 py-2 text-sm outline-none transition-colors"
                  style={{
                    backgroundColor: 'var(--bg-primary)',
                    borderColor: errors.subject ? '#EF4444' : 'var(--border-strong)',
                    color: 'var(--text-primary)',
                  }}
                />
                {errors.subject && (
                  <p
                    id={`${subjectId}-error`}
                    role="alert"
                    className="mt-1.5 text-xs text-red-500"
                  >
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor={messageId}
                  className="block text-xs font-medium mb-1.5"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Mensagem
                </label>
                <textarea
                  id={messageId}
                  name="message"
                  rows={5}
                  required
                  value={values.message}
                  onChange={(event) => handleFieldChange('message', event.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? `${messageId}-error` : undefined}
                  placeholder="Conte um pouco sobre o contexto, vaga ou projeto..."
                  className="w-full resize-y rounded-lg border px-3 py-2 text-sm outline-none transition-colors"
                  style={{
                    backgroundColor: 'var(--bg-primary)',
                    borderColor: errors.message ? '#EF4444' : 'var(--border-strong)',
                    color: 'var(--text-primary)',
                  }}
                />
                {errors.message && (
                  <p
                    id={`${messageId}-error`}
                    role="alert"
                    className="mt-1.5 text-xs text-red-500"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  {formEndpoint
                    ? 'Envio direto via endpoint configurado'
                    : 'Validação local · cópia rápida ou envio direto'}
                </span>

                <button
                  type="submit"
                  disabled={submitStatus === 'submitting'}
                  className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-white transition-opacity cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                  style={{ backgroundColor: 'var(--accent-primary)' }}
                >
                  {submitStatus === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Enviando...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Enviar mensagem</span>
                    </>
                  )}
                </button>
              </div>

              {/* Remote submission success */}
              {submitStatus === 'success' && (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-lg border p-4 text-sm"
                  style={{
                    backgroundColor: 'var(--bg-surface-elevated)',
                    borderColor: 'var(--status-available)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: 'var(--status-available)' }}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium">Mensagem enviada com sucesso!</p>
                      <p className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
                        Obrigado pelo contato. Retornarei assim que possível.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Local mode ready feedback (no VITE_CONTACT_FORM_ENDPOINT configured) */}
              {submitStatus === 'local-ready' && (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-lg border p-4 text-sm space-y-3"
                  style={{
                    backgroundColor: 'var(--bg-surface-elevated)',
                    borderColor: 'var(--accent-primary)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: 'var(--accent-primary)' }}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium">Mensagem validada e pronta para envio</p>
                      <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                        Nenhum endpoint externo está configurado neste ambiente estático. Copie a
                        mensagem formatada abaixo ou continue pelo canal direto.
                      </p>
                    </div>
                  </div>

                  <FallbackActions
                    copied={copiedTarget === 'message'}
                    onCopy={() => void handleCopyFormattedMessage()}
                    mailtoHref={mailtoHref}
                    linkedinUrl={linkedinUrl}
                  />
                </div>
              )}

              {/* Remote submission error */}
              {submitStatus === 'error' && (
                <div
                  role="alert"
                  className="rounded-lg border p-4 text-sm space-y-3"
                  style={{
                    backgroundColor: 'var(--bg-surface-elevated)',
                    borderColor: '#EF4444',
                    color: 'var(--text-primary)',
                  }}
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" aria-hidden="true" />
                    <div>
                      <p className="font-medium">Falha ao enviar pelo formulário</p>
                      <p className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
                        {submitErrorMessage}
                      </p>
                    </div>
                  </div>

                  <FallbackActions
                    copied={copiedTarget === 'message'}
                    onCopy={() => void handleCopyFormattedMessage()}
                    mailtoHref={mailtoHref}
                    linkedinUrl={linkedinUrl}
                  />
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
