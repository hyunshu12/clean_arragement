'use client';

import Link from 'next/link';

import { DASHBOARD_SECTIONS, type DashboardSectionId } from '@/constants/app';
import { cn } from '@/lib/utils';

import { Icon } from '@/components/ui/icon';

type DashboardSidebarProps = {
  activeSection: DashboardSectionId;
};

export const DashboardSidebar = ({ activeSection }: DashboardSidebarProps) => (
  <>
    <aside className="fixed left-0 top-0 z-40 hidden h-screen w-64 flex-col border-r border-slate-200 bg-slate-50/95 px-4 py-8 glass-nav lg:flex">
      <div className="mb-8 px-4">
        <h1 className="font-headline text-lg font-bold text-slate-900">관리 메뉴</h1>
        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">청소 배정 시스템</p>
      </div>
      <nav className="flex flex-col gap-1">
        {DASHBOARD_SECTIONS.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            aria-current={activeSection === item.id ? 'page' : undefined}
            className={cn(
              'flex items-center gap-3 rounded-lg px-4 py-3 text-left text-sm font-semibold transition-all duration-150 active:translate-x-1',
              activeSection === item.id
                ? 'bg-white text-primary shadow-sm'
                : 'text-slate-600 hover:bg-slate-200 hover:text-slate-900',
            )}
          >
            <Icon name={item.icon} className="text-[20px]" />
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
    </aside>

    <nav className="scrollbar-none sticky top-16 z-30 flex gap-2 overflow-x-auto border-b border-slate-200 bg-slate-50/90 px-4 py-3 glass-nav lg:hidden">
      {DASHBOARD_SECTIONS.map((item) => (
        <Link
          key={item.id}
          href={item.href}
          aria-current={activeSection === item.id ? 'page' : undefined}
          className={cn(
            'inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors',
            activeSection === item.id ? 'bg-white text-primary shadow-sm' : 'bg-slate-100 text-slate-600',
          )}
        >
          <Icon name={item.icon} className="text-[18px]" />
          <span>{item.label}</span>
        </Link>
      ))}
    </nav>
  </>
);
