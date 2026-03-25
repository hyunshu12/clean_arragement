'use client';

import { useEffect } from 'react';

export default function GlobalError({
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
    <html lang="ko">
      <body className="bg-surface text-on-surface">
        <main className="mx-auto flex min-h-screen max-w-3xl items-center px-4 py-16">
          <section className="w-full rounded-[28px] border border-outline-variant/20 bg-surface-container-lowest p-8 shadow-panel">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-error">Critical Error</p>
            <h1 className="mt-3 font-headline text-3xl font-bold tracking-tight text-on-surface">
              앱을 표시하는 중 치명적인 오류가 발생했습니다
            </h1>
            <p className="mt-4 text-sm leading-6 text-on-surface-variant">
              레이아웃 수준에서 문제가 생겨 기본 오류 화면으로 전환했습니다. 아래 버튼으로 다시 시도하거나
              학생 관리 화면부터 다시 열어 주세요.
            </p>
            {error.message ? (
              <pre className="mt-6 overflow-x-auto rounded-2xl bg-surface-container p-4 text-xs text-on-surface-variant">
                {error.message}
              </pre>
            ) : null}
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center justify-center rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-on-primary transition-opacity hover:opacity-90"
              >
                다시 시도
              </button>
              <button
                type="button"
                onClick={() => window.location.assign('/students')}
                className="inline-flex items-center justify-center rounded-full bg-surface-container-high px-4 py-2.5 text-sm font-semibold text-on-surface"
              >
                학생 관리로 이동
              </button>
            </div>
          </section>
        </main>
      </body>
    </html>
  );
}
