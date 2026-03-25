'use client';

import { APP_NAME, DASHBOARD_SECTIONS, type DashboardSectionId } from '@/constants/app';
import { MESSAGES } from '@/constants/messages';
import { usePrint } from '@/hooks/usePrint';
import { useAppStore } from '@/store/app-store';

import { downloadCsvDocument, downloadJsonDocument } from '@/features/import-export/services/file-download';
import { Icon } from '@/components/ui/icon';

type TopbarButtonProps = {
  icon: string;
  label: string;
  onClick: () => void;
  disabled?: boolean;
};

const TopbarButton = ({ icon, label, onClick, disabled }: TopbarButtonProps) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    className="rounded-full p-2 text-slate-500 transition-colors duration-200 hover:bg-slate-200/60 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-40"
    aria-label={label}
    title={label}
  >
    <Icon name={icon} className="text-[22px]" />
  </button>
);

type DashboardTopbarProps = {
  currentPage: DashboardSectionId;
};

export const DashboardTopbar = ({ currentPage }: DashboardTopbarProps) => {
  const { state, actions, dispatch } = useAppStore();
  const { openPrintView } = usePrint();
  const currentItem = DASHBOARD_SECTIONS.find((item) => item.id === currentPage);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 flex h-16 items-center justify-between border-b border-slate-200 bg-slate-50/80 px-4 glass-nav sm:px-6 lg:left-64 lg:px-8">
      <div className="flex items-center gap-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
            {currentItem?.label ?? APP_NAME}
          </p>
          <span className="font-headline text-lg font-semibold text-slate-900 sm:text-xl">{APP_NAME}</span>
        </div>
      </div>
      <div className="flex items-center gap-1 sm:gap-3">
        <TopbarButton
          icon="save"
          label="JSON 저장"
          onClick={() => {
            downloadJsonDocument(actions.exportDocument());
            dispatch({
              type: 'SET_NOTICE',
              notice: { kind: 'success', message: MESSAGES.exportSuccess },
            });
          }}
        />
        <TopbarButton
          icon="download"
          label="CSV 다운로드"
          disabled={!state.document.currentAssignment}
          onClick={() => {
            downloadCsvDocument(state.document);
            dispatch({
              type: 'SET_NOTICE',
              notice: { kind: 'success', message: MESSAGES.csvSuccess },
            });
          }}
        />
        <TopbarButton
          icon="print"
          label="인쇄용 보기"
          disabled={!state.document.currentAssignment}
          onClick={openPrintView}
        />
      </div>
    </header>
  );
};
