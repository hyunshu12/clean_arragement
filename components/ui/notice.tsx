import { cn } from '@/lib/utils';
import type { AppNotice } from '@/store/actions';

type NoticeProps = {
  notice: AppNotice;
  onClose?: () => void;
};

const classNameByKind: Record<AppNotice['kind'], string> = {
  success: 'border-secondary-container/40 bg-secondary-container/40 text-on-secondary-fixed-variant',
  error: 'border-error-container bg-error-container text-on-error-container',
  info: 'border-primary-fixed bg-primary-fixed text-on-primary-fixed-variant',
};

export const Notice = ({ notice, onClose }: NoticeProps) => (
  <div
    role="status"
    aria-live="polite"
    className={cn('flex items-start justify-between rounded-xl border px-4 py-3 text-sm shadow-panel', classNameByKind[notice.kind])}
  >
    <p>{notice.message}</p>
    {onClose ? (
      <button type="button" onClick={onClose} className="ml-4 text-xs font-semibold opacity-70 hover:opacity-100">
        닫기
      </button>
    ) : null}
  </div>
);
