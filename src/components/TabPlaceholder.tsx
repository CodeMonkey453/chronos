import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';

interface TabPlaceholderProps {
  kicker: string;
  title: string;
  description: string;
  phaseNote: string;
  showThemePreviewLink?: boolean;
}

export function TabPlaceholder({
  kicker,
  title,
  description,
  phaseNote,
  showThemePreviewLink = false,
}: TabPlaceholderProps) {
  return (
    <section className="space-y-6">
      <div className="space-y-2.5">
        <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-bronze">
          {kicker}
        </p>
        <h1 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-ink">
          {title}
        </h1>
        <p className="text-[15px] leading-relaxed text-ink-muted">
          {description}
        </p>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface p-5 shadow-[0_1px_2px_rgba(24,23,21,0.04)]">
        <p className="text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
          Phase 0 · Fundament
        </p>
        <p className="mt-2 text-sm leading-relaxed text-ink">{phaseNote}</p>
      </div>

      {showThemePreviewLink ? (
        <Link
          to="/lektion/preview"
          className="inline-flex min-h-12 w-full items-center justify-between rounded-xl border border-hairline bg-stone-subtle/70 px-4 py-3 text-sm font-medium text-ink transition-colors hover:bg-stone-subtle"
        >
          <span>Gekapseltes Lektions-Theme prüfen</span>
          <ArrowRight className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
        </Link>
      ) : null}
    </section>
  );
}
