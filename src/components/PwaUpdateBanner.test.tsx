import { act, fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type { RegisterSWOptions } from 'vite-plugin-pwa/types';
import { PwaUpdateBanner } from './PwaUpdateBanner.tsx';

function createRegisterStub() {
  let capturedOptions: RegisterSWOptions | undefined;
  const updateSw = vi.fn(async () => undefined);
  const registerSwFn = vi.fn((options?: RegisterSWOptions) => {
    capturedOptions = options;
    return updateSw;
  });

  return {
    registerSwFn,
    updateSw,
    triggerNeedRefresh: () => capturedOptions?.onNeedRefresh?.(),
    triggerOfflineReady: () => capturedOptions?.onOfflineReady?.(),
  };
}

describe('PwaUpdateBanner', () => {
  it('zeigt nichts an, solange weder Update noch Offline-Status gemeldet wurden', () => {
    const stub = createRegisterStub();
    const { container } = render(
      <PwaUpdateBanner registerSwFn={stub.registerSwFn} />,
    );
    expect(stub.registerSwFn).toHaveBeenCalledTimes(1);
    expect(container.firstChild).toBeNull();
  });

  it('zeigt bei onNeedRefresh den Update-Banner und ruft updateSW(true) bei Klick auf Aktualisieren auf', () => {
    const stub = createRegisterStub();
    render(<PwaUpdateBanner registerSwFn={stub.registerSwFn} />);

    act(() => {
      stub.triggerNeedRefresh();
    });

    expect(
      screen.getByText('Eine neue Version von Chronos ist verfügbar.'),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Aktualisieren' }));
    expect(stub.updateSw).toHaveBeenCalledTimes(1);
    expect(stub.updateSw).toHaveBeenCalledWith(true);
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('lässt sich mit Später schließen ohne updateSW aufzurufen', () => {
    const stub = createRegisterStub();
    render(<PwaUpdateBanner registerSwFn={stub.registerSwFn} />);

    act(() => {
      stub.triggerNeedRefresh();
    });

    fireEvent.click(screen.getByRole('button', { name: 'Später' }));
    expect(stub.updateSw).not.toHaveBeenCalled();
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('zeigt bei onOfflineReady den dezenten Offline-Hinweis und schließt per Verstanden', () => {
    const stub = createRegisterStub();
    render(<PwaUpdateBanner registerSwFn={stub.registerSwFn} />);

    act(() => {
      stub.triggerOfflineReady();
    });

    expect(
      screen.getByText('Chronos ist jetzt auch offline verfügbar.'),
    ).toBeInTheDocument();
    expect(screen.getByRole('status').getAttribute('style') ?? '').toContain(
      'top:',
    );

    fireEvent.click(screen.getByRole('button', { name: 'Hinweis schließen' }));
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('wirft keinen Fehler, falls registerSW auf lokalem HTTP fehlschlägt', () => {
    const failingRegister = vi.fn(() => {
      throw new Error('Service Worker unavailable');
    });

    const { container } = render(
      <PwaUpdateBanner registerSwFn={failingRegister} />,
    );
    expect(container.firstChild).toBeNull();
  });
});
