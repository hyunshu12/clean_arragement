import type { ReactElement, ReactNode, SVGProps } from 'react';

import { cn } from '@/lib/utils';

type IconProps = {
  name: string;
  className?: string;
  fill?: boolean;
};

type SvgIconComponent = (props: SVGProps<SVGSVGElement>) => ReactElement;

const createSvgIcon = (children: ReactNode): SvgIconComponent =>
  function SvgIcon(props: SVGProps<SVGSVGElement>) {
    return (
      <svg
        viewBox="0 0 24 24"
        width="1em"
        height="1em"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        {...props}
      >
        {children}
      </svg>
    );
  };

const icons: Record<string, SvgIconComponent> = {
  add: createSvgIcon(
    <>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </>,
  ),
  add_circle: createSvgIcon(
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 8v8" />
      <path d="M8 12h8" />
    </>,
  ),
  assignment_turned_in: createSvgIcon(
    <>
      <path d="M9 4.5h6" />
      <path d="M9 3h6a1.5 1.5 0 0 1 1.5 1.5V6h2a1.5 1.5 0 0 1 1.5 1.5v11A2.5 2.5 0 0 1 17.5 21h-11A2.5 2.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6h2V4.5A1.5 1.5 0 0 1 9 3Z" />
      <path d="m8.5 12.5 2.3 2.3 4.7-5.1" />
    </>,
  ),
  calendar_today: createSvgIcon(
    <>
      <rect x="4" y="5" width="16" height="15" rx="2.5" />
      <path d="M8 3.5v3" />
      <path d="M16 3.5v3" />
      <path d="M4 9.5h16" />
    </>,
  ),
  check_circle: createSvgIcon(
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m8.7 12.3 2.2 2.2 4.5-4.9" />
    </>,
  ),
  cleaning_services: createSvgIcon(
    <>
      <path d="M14 4.5 8.5 10" />
      <path d="m13.8 4.3 2.2 2.2" />
      <path d="M10.2 11.8 6 16" />
      <path d="M5 17c1.5-.8 3.1-.8 4.6 0 1.4.7 2.8.7 4.2 0 1.4-.7 2.8-.7 4.2 0" />
      <path d="M6 16v3" />
      <path d="M8 15v4" />
    </>,
  ),
  directions_walk: createSvgIcon(
    <>
      <circle cx="14" cy="5.5" r="2" />
      <path d="m12.7 9 2.2 2.4 2.6 1.1" />
      <path d="m14.5 11.5-2.2 3.1-2.6 1.8" />
      <path d="m12.4 14.9 1.1 4.6" />
      <path d="m10.5 11.5-2.6 2.6" />
    </>,
  ),
  download: createSvgIcon(
    <>
      <path d="M12 4.5v10" />
      <path d="m8 11.5 4 4 4-4" />
      <path d="M5 19.5h14" />
    </>,
  ),
  edit_square: createSvgIcon(
    <>
      <rect x="4" y="4" width="16" height="16" rx="2.5" />
      <path d="m9 15 5.8-5.8 2 2L11 17H9Z" />
    </>,
  ),
  folder_open: createSvgIcon(
    <>
      <path d="M3.5 8.5A2.5 2.5 0 0 1 6 6h4l2 2h6A2.5 2.5 0 0 1 20.5 10.5v5A2.5 2.5 0 0 1 18 18H6A2.5 2.5 0 0 1 3.5 15.5Z" />
      <path d="M3.5 10h17" />
    </>,
  ),
  group: createSvgIcon(
    <>
      <circle cx="9" cy="9" r="2.5" />
      <circle cx="16" cy="10" r="2" />
      <path d="M4.5 18a4.5 4.5 0 0 1 9 0" />
      <path d="M14 18c0-2 1.2-3.3 3.5-3.8 1.2-.2 2.2.1 3 .8" />
    </>,
  ),
  info: createSvgIcon(
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 10.5v5" />
      <path d="M12 7.8h.01" />
    </>,
  ),
  mop: createSvgIcon(
    <>
      <path d="M14 4 9 9" />
      <path d="M8.2 9.8 6 12" />
      <path d="M5 13.2c1.6-.9 3.2-.9 4.8 0 1.6.9 3.2.9 4.8 0" />
      <path d="M6 12v5" />
      <path d="M8 11v6" />
      <path d="M10 10v6" />
    </>,
  ),
  open_with: createSvgIcon(
    <>
      <path d="m12 4-2.5 2.5" />
      <path d="M12 4 14.5 6.5" />
      <path d="M12 20v-8" />
      <path d="m20 12-2.5-2.5" />
      <path d="M20 12 17.5 14.5" />
      <path d="M4 12h8" />
      <path d="m12 20-2.5-2.5" />
      <path d="M12 20 14.5 17.5" />
      <path d="M12 4v8" />
      <path d="m4 12 2.5-2.5" />
      <path d="M4 12 6.5 14.5" />
    </>,
  ),
  person_add: createSvgIcon(
    <>
      <circle cx="10" cy="8" r="3" />
      <path d="M4.5 18a5.5 5.5 0 0 1 11 0" />
      <path d="M18 8v6" />
      <path d="M15 11h6" />
    </>,
  ),
  person_remove: createSvgIcon(
    <>
      <circle cx="10" cy="8" r="3" />
      <path d="M4.5 18a5.5 5.5 0 0 1 11 0" />
      <path d="M15.5 11h5" />
    </>,
  ),
  print: createSvgIcon(
    <>
      <path d="M7 8V4.5h10V8" />
      <rect x="5" y="10" width="14" height="7" rx="2.5" />
      <path d="M8 14.5h8" />
      <path d="M8 17v2.5h8V17" />
    </>,
  ),
  recycling: createSvgIcon(
    <>
      <path d="m10 5 1.6-2 2 3.2" />
      <path d="m13.6 6.2 2.8 4.7" />
      <path d="m18.5 12.5 2.3.3-1.8 3" />
      <path d="m17.2 15.8-5.3-.1" />
      <path d="m10.4 16-1.1 2L6 16" />
      <path d="m8.9 14.8-2.6-4.6" />
      <path d="M5.3 9.3 3 9l1.7-3" />
    </>,
  ),
  save: createSvgIcon(
    <>
      <path d="M5 4.5h11l3 3v11A2.5 2.5 0 0 1 16.5 21h-11A2.5 2.5 0 0 1 3 18.5v-11A3 3 0 0 1 5 4.5Z" />
      <path d="M7 4.5v5h8v-5" />
      <path d="M8 16.5h8" />
    </>,
  ),
  shuffle: createSvgIcon(
    <>
      <path d="M4 7h3.5c1.7 0 2.6.5 3.8 2l5.2 7" />
      <path d="M16 7h4v4" />
      <path d="m20 7-5.5 5.5" />
      <path d="M4 17h3.5c1.8 0 2.7-.5 3.8-2l1.2-1.6" />
      <path d="M16 17h4v-4" />
      <path d="m20 17-3.7-3.7" />
    </>,
  ),
  swap_horiz: createSvgIcon(
    <>
      <path d="M5 8h11" />
      <path d="m13 5 3 3-3 3" />
      <path d="M19 16H8" />
      <path d="m11 19-3-3 3-3" />
    </>,
  ),
  undo: createSvgIcon(
    <>
      <path d="m8 8-4 4 4 4" />
      <path d="M5 12h7.5A6.5 6.5 0 1 1 10 24" />
    </>,
  ),
  warning: createSvgIcon(
    <>
      <path d="M12 4.5 20 19H4Z" />
      <path d="M12 9v4.5" />
      <path d="M12 16.5h.01" />
    </>,
  ),
  window: createSvgIcon(
    <>
      <rect x="4" y="4.5" width="16" height="15" rx="2" />
      <path d="M12 4.5v15" />
      <path d="M4 11.5h16" />
    </>,
  ),
};

const FallbackIcon = createSvgIcon(
  <>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 8v8" />
    <path d="M8 12h8" />
  </>,
);

export const Icon = ({ name, className }: IconProps) => {
  const SvgIcon = icons[name] ?? FallbackIcon;

  return <SvgIcon className={cn('inline-block h-[1em] w-[1em] shrink-0 align-middle', className)} />;
};
