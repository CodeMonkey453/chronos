import { NavLink } from 'react-router';
import { resolveAssetUrl } from '../utils/assetUrl.ts';
import { NAV_ITEMS } from './navItems.ts';

export function DesktopSidebar() {
  const iconUrl = resolveAssetUrl('icons/icon-192.png');

  return (
    <aside className="sticky top-0 flex h-dvh w-52 shrink-0 flex-col border-r border-gold/20 bg-gradient-to-b from-navy-deep via-navy to-navy-soft text-paper shadow-[4px_0_24px_rgba(14,21,37,0.16)] lg:w-64">
      <div className="flex items-center gap-3 border-b border-white/10 px-4 py-4 lg:gap-3.5 lg:px-5 lg:py-6">
        <img
          src={iconUrl}
          alt="Chronos Icon"
          className="h-10 w-10 shrink-0 rounded-xl border border-gold/35 shadow-[0_4px_12px_rgba(0,0,0,0.35)]"
        />
        <div className="min-w-0">
          <p className="truncate font-serif text-xl font-semibold tracking-tight text-paper">
            Chronos
          </p>
          <p className="truncate text-[11px] font-medium uppercase tracking-[0.14em] text-gold-bright/85">
            Museum &amp; Lernen
          </p>
        </div>
      </div>

      <nav
        aria-label="Hauptnavigation"
        className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-3 lg:gap-1.5 lg:px-3.5 lg:py-5"
      >
        {NAV_ITEMS.map(({ to, label, description, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            aria-label={label}
            className={({ isActive }) =>
              [
                'group flex min-h-12 items-center gap-3 rounded-xl px-3.5 py-2.5 transition-all',
                'focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold',
                isActive
                  ? 'border border-gold/35 bg-gold/16 text-gold-bright shadow-[0_4px_14px_rgba(0,0,0,0.2)]'
                  : 'border border-transparent text-paper/75 hover:bg-white/6 hover:text-paper',
              ].join(' ')
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  className={[
                    'h-5 w-5 shrink-0 transition-colors',
                    isActive
                      ? 'text-gold-bright'
                      : 'text-paper/60 group-hover:text-paper',
                  ].join(' ')}
                  strokeWidth={isActive ? 2.15 : 1.75}
                  aria-hidden="true"
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium leading-tight">
                    {label}
                  </span>
                  <span
                    className={[
                      'hidden truncate text-[11px] leading-tight mt-0.5 lg:block',
                      isActive ? 'text-gold-bright/80' : 'text-paper/45',
                    ].join(' ')}
                  >
                    {description}
                  </span>
                </span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="hidden border-t border-white/10 px-5 py-4 lg:block">
        <p className="text-[11px] leading-relaxed text-paper/55">
          Lokal gespeichert · Offline bereit · Quellenbasierte Inhalte
        </p>
      </div>
    </aside>
  );
}
