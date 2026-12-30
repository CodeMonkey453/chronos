import { NavLink } from 'react-router';
import { NAV_ITEMS } from './navItems.ts';

export function BottomTabBar() {
  return (
    <nav
      aria-label="Hauptnavigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/25 bg-navy-deep/95 text-paper shadow-[0_-8px_28px_rgba(14,21,37,0.28)] backdrop-blur-md"
      style={{
        paddingBottom: 'env(safe-area-inset-bottom)',
        paddingLeft: 'env(safe-area-inset-left)',
        paddingRight: 'env(safe-area-inset-right)',
      }}
    >
      <div className="mx-auto flex w-full max-w-lg items-stretch justify-between gap-0.5 px-1.5 py-1.5">
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              [
                'relative flex min-h-14 min-w-12 flex-1 flex-col items-center justify-center gap-1 rounded-2xl px-0.5 py-1.5 text-[10px] font-medium tracking-[0.01em] transition-all sm:text-[10.5px]',
                'focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold',
                isActive
                  ? 'bg-gold/18 text-gold-bright shadow-[inset_0_0_0_1px_rgba(200,162,74,0.35)]'
                  : 'text-paper/70 hover:bg-white/5 hover:text-paper',
              ].join(' ')
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  className="h-[19px] w-[19px] shrink-0"
                  strokeWidth={isActive ? 2.2 : 1.75}
                  aria-hidden="true"
                />
                <span className="truncate">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
