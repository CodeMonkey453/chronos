import { NavLink, useLocation } from 'react-router';
import { NAV_ITEMS } from './navItems.ts';

export function BottomTabBar() {
  const { pathname } = useLocation();

  return (
    <nav
      aria-label="Hauptnavigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-hairline bg-surface/98 text-ink shadow-[0_-4px_20px_rgba(21,24,33,0.06)] backdrop-blur-md"
      style={{
        paddingBottom: 'env(safe-area-inset-bottom)',
        paddingLeft: 'env(safe-area-inset-left)',
        paddingRight: 'env(safe-area-inset-right)',
      }}
    >
      <div className="mx-auto flex w-full max-w-lg items-stretch justify-between gap-0 px-1 py-1.5">
        {NAV_ITEMS.map(({ to, label, shortLabel, icon: Icon, end, matchPrefix }) => {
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
                  'relative flex min-h-14 min-w-12 flex-1 flex-col items-center justify-center gap-1 rounded-xl px-0.5 py-1.5 text-[10px] font-medium leading-none tracking-[0.01em] transition-colors sm:text-[11px]',
                  'focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold',
                  active
                    ? 'bg-navy text-paper'
                    : 'text-ink-muted hover:bg-stone-subtle hover:text-ink',
                ].join(' ');
              }}
            >
              {({ isActive }) => {
                const active = isActive || forceActive;
                return (
                  <>
                    <Icon
                      className={`h-[19px] w-[19px] shrink-0 ${
                        active ? 'text-gold-bright' : ''
                      }`}
                      strokeWidth={active ? 2.2 : 1.8}
                      aria-hidden="true"
                    />
                    {shortLabel ? (
                      <>
                        <span className="max-w-full min-[390px]:hidden">
                          {shortLabel}
                        </span>
                        <span className="hidden max-w-full min-[390px]:inline">
                          {label}
                        </span>
                      </>
                    ) : (
                      <span className="max-w-full">{label}</span>
                    )}
                  </>
                );
              }}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
