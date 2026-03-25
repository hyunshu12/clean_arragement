import type { AppDocument } from '@/entities/schedule-set/types';
import { getNowIso } from '@/lib/date/get-now-iso';

export const serializeDocument = (document: AppDocument): string =>
  JSON.stringify(
    {
      ...document,
      savedAt: getNowIso(),
    },
    null,
    2,
  );
