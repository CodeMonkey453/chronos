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
        <main className="min-w-0 flex-1 px-6 py-6 lg:px-8 lg:py-8">
          <div className="mx-auto w-full max-w-6xl xl:max-w-7xl">
            <Outlet />
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-dvh w-full overflow-x-clip bg-paper text-ink">
      <header
        className="border-b border-hairline bg-surface text-ink"
        style={{ paddingTop: 'env(safe-area-inset-top)' }}
      >
        <div className="mx-auto flex w-full max-w-lg items-center justify-between gap-3 px-5 py-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <img
              src={iconUrl}
              alt="Chronos Icon"
              className="h-8 w-8 shrink-0 rounded-lg border border-gold/40"
            />
            <span className="truncate font-serif text-xl font-semibold tracking-tight text-ink">
              Chronos
            </span>
          </div>
          <span className="shrink-0 text-xs font-medium text-ink-muted">
            Geschichte lernen
          </span>
        </div>
      </header>

      <main
        className="mx-auto w-full max-w-lg px-5 pt-5"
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
