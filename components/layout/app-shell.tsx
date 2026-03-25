'use client';

import type { PropsWithChildren, ReactNode } from 'react';
import { useEffect } from 'react';

import Link from 'next/link';

import { APP_NAME, APP_VERSION, DASHBOARD_SECTIONS, type DashboardSectionId } from '@/constants/app';
import { useAutosave } from '@/hooks/useAutosave';
import { cn } from '@/lib/utils';
import { useAppStore } from '@/store/app-store';

import { getAssignmentSummary } from '@/features/assignments/utils/get-assignment-summary';
import { Notice } from '@/components/ui/notice';
import { DashboardSidebar } from './dashboard-sidebar';
import { DashboardTopbar } from './dashboard-topbar';

type AppShellProps = PropsWithChildren<{
  currentPage: DashboardSectionId;
  eyebrow: string;
  title: string;
  description: string;
  actions?: ReactNode;
  supplementary?: ReactNode;
  heroClassName?: string;
  heroGlowClassName?: string;
}>;

const quickLinkClassName =
  'inline-flex items-center justify-center rounded-full border border-outline-variant/20 bg-white px-4 py-2 text-sm font-semibold text-on-surface transition-colors hover:border-primary hover:text-primary';

export const AppShell = ({
  currentPage,
  eyebrow,
  title,
  description,
  actions,
  supplementary,
  heroClassName,
  heroGlowClassName,
  children,
}: AppShellProps) => {
  const { state, actions: storeActions } = useAppStore();
  const summary = getAssignmentSummary(state.document);
  const assignedCount = Math.max(summary.activeStudentCount - summary.unassignedCount, 0);

  useAutosave(state.document, state.ui.hydrated);

  useEffect(() => {
    document.title = `${title} | ${APP_NAME}`;
  }, [title]);

  const stats = [
    {
      label: '등록 학생',
      value: `${state.document.students.length}명`,
      tone: 'bg-primary-fixed text-on-primary-fixed',
    },
    {
      label: '활성 학생',
      value: `${summary.activeStudentCount}명`,
      tone: 'bg-secondary-fixed text-on-secondary-fixed',
    },
    {
      label: '역할 슬롯',
      value: `${summary.totalRequiredSlots}칸`,
      tone: 'bg-tertiary-fixed text-on-tertiary-fixed',
    },
    {
      label: '현재 배정',
      value: state.document.currentAssignment ? `${assignedCount}명 완료` : '배정 전',
      tone: 'bg-surface-container text-on-surface',
    },
  ] as const;

  return (
    <>
      <a
        href="#main-content"
        className="sr-only fixed left-4 top-4 z-[70] rounded-full bg-white px-4 py-2 text-sm font-semibold text-on-surface shadow-panel focus:not-sr-only"
      >
        본문으로 건너뛰기
      </a>
      <DashboardSidebar activeSection={currentPage} />
      <DashboardTopbar currentPage={currentPage} />

      <main id="main-content" className="min-h-screen lg:ml-64">
        <section className="mx-auto w-full max-w-7xl px-4 pb-12 pt-24 sm:px-6 lg:px-8">
          {state.ui.notice ? <Notice notice={state.ui.notice} onClose={storeActions.clearNotice} /> : null}

          <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1.6fr)_minmax(280px,0.8fr)]">
            <section
              className={cn(
                'group relative overflow-hidden rounded-[28px] bg-surface-container-lowest p-7 shadow-panel sm:p-8',
                heroClassName,
              )}
            >
              <div className="relative z-10">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
                <h1 className="mt-3 font-headline text-3xl font-bold tracking-tight text-on-surface sm:text-4xl">
                  {title}
                </h1>
                <p className="mt-4 max-w-3xl text-sm leading-6 text-on-surface-variant sm:text-base">
                  {description}
                </p>
                {actions ? <div className="mt-7 flex flex-wrap gap-3">{actions}</div> : null}
              </div>
              <div
                className={cn(
                  'absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-primary/10 blur-3xl transition-colors group-hover:bg-primary/15',
                  heroGlowClassName,
                )}
              />
            </section>

            <div className="space-y-4">
              {supplementary ?? (
                <section className="rounded-[28px] border border-outline-variant/20 bg-surface-container-lowest p-6 shadow-panel">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-outline">전체 진행 현황</p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
                    {stats.map((stat) => (
                      <div key={stat.label} className={cn('rounded-2xl px-4 py-3', stat.tone)}>
                        <p className="text-xs font-medium opacity-70">{stat.label}</p>
                        <p className="mt-2 text-xl font-semibold">{stat.value}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>
          </div>

          <div className="mt-10 space-y-6">{children}</div>
        </section>

        <footer className="mt-auto flex flex-col items-center justify-between gap-4 border-t border-slate-200 bg-slate-50 px-8 py-6 md:flex-row">
          <span className="text-xs font-medium text-slate-400">© 2026 {APP_NAME} v{APP_VERSION}.0.0</span>
          <div className="flex flex-wrap gap-3">
            {DASHBOARD_SECTIONS.filter((item) => item.id === 'assign' || item.id === 'files' || item.id === 'results').map(
              (item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className={cn(
                    'text-xs font-medium transition-opacity hover:text-slate-700',
                    item.id === currentPage ? 'text-slate-700' : 'text-slate-400',
                  )}
                >
                  {item.label}
                </Link>
              ),
            )}
          </div>
        </footer>
      </main>

      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute right-[-10%] top-[-10%] h-[40%] w-[40%] rounded-full bg-primary/5 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] h-[30%] w-[30%] rounded-full bg-secondary/5 blur-[100px]" />
      </div>
    </>
  );
};

export const AppShellLink = ({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) => (
  <Link href={href} className={cn(quickLinkClassName, className)}>
    {children}
  </Link>
);
