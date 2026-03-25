import type { Role } from '@/entities/role/types';
import { createId } from '@/lib/ids/create-id';

export const createRole = (overrides?: Partial<Role>): Role => ({
  id: overrides?.id ?? createId('role'),
  name: overrides?.name?.trim() ?? '',
  requiredCount: overrides?.requiredCount ?? 1,
  note: overrides?.note?.trim() || undefined,
});
