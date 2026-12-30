import { Outlet } from 'react-router';
import { BottomTabBar } from './BottomTabBar.tsx';

export function AppShell() {
  return (
    <div className="min-h-dvh w-full overflow-x-clip bg-paper text-ink">
      <header className="border-b border-hairline/80 bg-paper">
        <div className="mx-auto flex w-full max-w-lg items-baseline justify-between px-5 py-4">
          <span className="font-serif text-xl font-semibold tracking-tight text-ink">
            Chronos
          </span>
          <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted">
            Geschichte lernen
          </span>
        </div>
      </header>

      <main
        className="mx-auto w-full max-w-lg px-5 pt-6"
        style={{
          paddingBottom: 'calc(5.25rem + env(safe-area-inset-bottom))',
        }}
      >
        <Outlet />
      </main>

      <BottomTabBar />
    </div>
  );
}
