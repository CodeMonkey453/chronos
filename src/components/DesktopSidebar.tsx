import { NavLink, useLocation } from 'react-router';
import { resolveAssetUrl } from '../utils/assetUrl.ts';
import { NAV_ITEMS } from './navItems.ts';

export function DesktopSidebar() {
  const iconUrl = resolveAssetUrl('icons/icon-192.png');
  const { pathname } = useLocation();

  return (
    <aside className="sticky top-0 flex h-dvh w-52 shrink-0 flex-col border-r border-hairline bg-surface text-ink lg:w-56">
      <div className="flex items-center gap-3 border-b border-hairline px-4 py-5 lg:px-5">
        <img
          src={iconUrl}
          alt="Chronos Icon"
          className="h-9 w-9 shrink-0 rounded-xl border border-gold/40 shadow-xs"
        />
        <span className="truncate font-serif text-2xl font-semibold tracking-tight text-ink">
          Chronos
        </span>
      </div>

      <nav
        aria-label="Hauptnavigation"
        className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-4"
      >
        {NAV_ITEMS.map(({ to, label, icon: Icon, end, matchPrefix }) => {
          const forceActive =
            matchPrefix !== undefined && pathname.startsWith(matchPrefix);

          return (
            <NavLink
              key={to}
              to={to}
              end={end}
              aria-label={label}
              className={({ isActive }) => {
                const active = isActive || forceActive;
                return [
                  'group flex min-h-12 items-center gap-3 rounded-xl px-3.5 py-2.5 text-[15px] font-medium transition-colors',
                  'focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold',
                  active
                    ? 'bg-navy text-paper shadow-xs'
                    : 'text-ink-muted hover:bg-stone-subtle hover:text-ink',
                ].join(' ');
              }}
            >
              {({ isActive }) => {
                const active = isActive || forceActive;
                return (
                  <>
                    <Icon
                      className={[
                        'h-5 w-5 shrink-0 transition-colors',
                        active
                          ? 'text-gold-bright'
                          : 'text-ink-muted group-hover:text-ink',
                      ].join(' ')}
                      strokeWidth={active ? 2.15 : 1.8}
                      aria-hidden="true"
                    />
                    <span className="truncate leading-tight">{label}</span>
                  </>
                );
              }}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
