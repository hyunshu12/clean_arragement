import Link from 'next/link';

export default function Custom404Page() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl items-center px-4 py-16">
      <section className="w-full rounded-[28px] border border-outline-variant/20 bg-surface-container-lowest p-8 shadow-panel">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-outline">404 Not Found</p>
        <h1 className="mt-3 font-headline text-3xl font-bold tracking-tight text-on-surface">
          요청한 페이지를 찾을 수 없습니다
        </h1>
        <p className="mt-4 text-sm leading-6 text-on-surface-variant">
          주소가 바뀌었거나 잘못된 링크일 수 있습니다. 아래에서 학생 관리 화면이나 배정 결과 화면으로 다시
          이동해 주세요.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/students"
            className="inline-flex items-center justify-center rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-on-primary transition-opacity hover:opacity-90"
          >
            학생 관리로 이동
          </Link>
          <Link
            href="/results"
            className="inline-flex items-center justify-center rounded-full bg-surface-container-high px-4 py-2.5 text-sm font-semibold text-on-surface"
          >
            배정 결과 보기
          </Link>
        </div>
      </section>
    </main>
  );
}
