import { Outlet } from 'react-router';
import { useMediaQuery } from '../hooks/useMediaQuery.ts';
import { resolveAssetUrl } from '../utils/assetUrl.ts';
import { BottomTabBar } from './BottomTabBar.tsx';
import { DesktopSidebar } from './DesktopSidebar.tsx';

export function AppShell() {
  const isDesktop = useMediaQuery('(min-width: 768px)');
  const iconUrl = resolveAssetUrl('icons/icon-192.png');

  if (isDesktop) {
    return (
      <div className="flex min-h-dvh w-full overflow-x-clip bg-paper text-ink">
        <DesktopSidebar />
        <main className="min-w-0 flex-1 px-5 py-6 md:px-6 md:py-7 lg:px-10 lg:py-8">
          <div className="mx-auto w-full max-w-5xl xl:max-w-6xl">
            <Outlet />
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-dvh w-full overflow-x-clip bg-paper text-ink">
      <header
        className="border-b border-gold/25 bg-gradient-to-r from-navy-deep via-navy to-navy-soft text-paper shadow-[0_4px_18px_rgba(14,21,37,0.16)]"
        style={{ paddingTop: 'env(safe-area-inset-top)' }}
      >
        <div className="mx-auto flex w-full max-w-lg items-center justify-between gap-3 px-5 py-3.5">
          <div className="flex min-w-0 items-center gap-3">
            <img
              src={iconUrl}
              alt="Chronos Icon"
              className="h-8 w-8 shrink-0 rounded-lg border border-gold/35"
            />
            <span className="truncate font-serif text-xl font-semibold tracking-tight text-paper">
              Chronos
            </span>
          </div>
          <span className="shrink-0 text-[10.5px] font-medium uppercase tracking-[0.16em] text-gold-bright/90">
            Geschichte lernen
          </span>
        </div>
      </header>

      <main
        className="mx-auto w-full max-w-lg px-5 pt-6"
        style={{
          paddingBottom: 'calc(6rem + env(safe-area-inset-bottom))',
        }}
      >
        <Outlet />
      </main>

      <BottomTabBar />
    </div>
  );
}
