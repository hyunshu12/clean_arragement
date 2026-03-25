import type { Student } from '@/entities/student/types';
import { createId } from '@/lib/ids/create-id';

export const createStudent = (overrides?: Partial<Student>): Student => ({
  id: overrides?.id ?? createId('student'),
  name: overrides?.name?.trim() ?? '',
  note: overrides?.note?.trim() || undefined,
  isActive: overrides?.isActive ?? true,
});
