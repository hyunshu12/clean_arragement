import { APP_NAME } from '@/constants/app';

export const PageHeader = () => (
  <header className="rounded-panel border border-slate-200 bg-gradient-to-br from-mist via-white to-amber-50 p-6 shadow-soft">
    <div className="max-w-3xl">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-pine">Local-first classroom utility</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{APP_NAME}</h1>
      <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
        학생과 청소 역할을 입력하면 랜덤 배정을 만들고, 배정 뒤에는 직접 swap 또는 이동으로 결과를 다듬을 수 있습니다.
        모든 데이터는 브라우저에 자동 저장되며 JSON/CSV/인쇄로 바로 꺼낼 수 있습니다.
      </p>
    </div>
  </header>
);
