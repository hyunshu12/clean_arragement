'use client';

import { useEffect } from 'react';

import { Button } from '@/components/ui/button';

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl items-center px-4 py-16">
      <section className="w-full rounded-[28px] border border-outline-variant/20 bg-surface-container-lowest p-8 shadow-panel">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-error">Application Error</p>
        <h1 className="mt-3 font-headline text-3xl font-bold tracking-tight text-on-surface">
          화면을 불러오는 중 문제가 발생했습니다
        </h1>
        <p className="mt-4 text-sm leading-6 text-on-surface-variant">
          잠시 후 다시 시도해 주세요. 같은 문제가 반복되면 현재 화면을 새로고침하거나 이전 단계로 돌아가면
          복구되는 경우가 많습니다.
        </p>
        {error.message ? (
          <pre className="mt-6 overflow-x-auto rounded-2xl bg-surface-container p-4 text-xs text-on-surface-variant">
            {error.message}
          </pre>
        ) : null}
        <div className="mt-6 flex flex-wrap gap-3">
          <Button onClick={reset}>다시 시도</Button>
          <Button variant="secondary" onClick={() => window.location.assign('/students')}>
            학생 관리로 이동
          </Button>
        </div>
      </section>
    </main>
  );
}
