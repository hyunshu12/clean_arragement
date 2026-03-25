import type { AppDocument, ScheduleSet } from '@/entities/schedule-set/types';
import { createId } from '@/lib/ids/create-id';
import { getNowIso } from '@/lib/date/get-now-iso';

export const createEmptyDocument = (): AppDocument => ({
  version: 1,
  savedAt: getNowIso(),
  students: [],
  roles: [],
  currentAssignment: null,
});

export const createScheduleSet = (name: string, documents: AppDocument[] = []): ScheduleSet => ({
  id: createId('schedule-set'),
  name,
  createdAt: getNowIso(),
  documents,
});
