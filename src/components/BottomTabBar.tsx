import { Clock, Compass, Globe, Landmark, User } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { NavLink } from 'react-router';

interface TabItem {
  to: string;
  label: string;
  icon: LucideIcon;
  end?: boolean;
}

const TABS: readonly TabItem[] = [
  { to: '/', label: 'Start', icon: Compass, end: true },
  { to: '/timeline', label: 'Timeline', icon: Clock },
  { to: '/voelker', label: 'Völker', icon: Globe },
  { to: '/museum', label: 'Museum', icon: Landmark },
  { to: '/profil', label: 'Profil', icon: User },
];

export function BottomTabBar() {
  return (
    <nav
      aria-label="Hauptnavigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-hairline bg-paper/95 backdrop-blur-md"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="mx-auto flex w-full max-w-lg items-stretch justify-between px-1">
        {TABS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              [
                'relative flex min-h-14 min-w-12 flex-1 flex-col items-center justify-center gap-1 px-1 py-2 text-[11px] font-medium tracking-[0.01em] transition-colors',
                'focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-bronze',
                isActive ? 'text-ink' : 'text-ink-muted hover:text-ink',
              ].join(' ')
            }
          >
            {({ isActive }) => (
              <>
                <span
                  aria-hidden="true"
                  className={[
                    'absolute top-0 h-0.5 w-8 rounded-full transition-colors',
                    isActive ? 'bg-bronze' : 'bg-transparent',
                  ].join(' ')}
                />
                <Icon
                  className="h-5 w-5 shrink-0"
                  strokeWidth={isActive ? 2.1 : 1.7}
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
