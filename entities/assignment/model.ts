import type { AssignmentResult, AssignmentSlot } from '@/entities/assignment/types';
import { createId } from '@/lib/ids/create-id';
import { getNowIso } from '@/lib/date/get-now-iso';

export const createAssignmentSlot = (
  roleId: string,
  order: number,
  assignedStudentId: string | null = null,
): AssignmentSlot => ({
  id: createId('slot'),
  roleId,
  assignedStudentId,
  order,
});

export const createAssignmentResult = (slots: AssignmentSlot[]): AssignmentResult => ({
  id: createId('assignment'),
  createdAt: getNowIso(),
  slots,
  unassignedStudentIds: [],
});
