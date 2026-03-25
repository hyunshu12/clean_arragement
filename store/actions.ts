import type { AssignmentResult } from '@/entities/assignment/types';
import type { Role } from '@/entities/role/types';
import type { AppDocument } from '@/entities/schedule-set/types';
import type { Student } from '@/entities/student/types';

export type NoticeKind = 'success' | 'error' | 'info';

export type AppNotice = {
  kind: NoticeKind;
  message: string;
};

export type AppAction =
  | { type: 'HYDRATE'; document: AppDocument | null }
  | { type: 'DISMISS_NOTICE' }
  | { type: 'ADD_STUDENT'; student: Student }
  | { type: 'UPDATE_STUDENT'; studentId: string; patch: Partial<Student> }
  | { type: 'REMOVE_STUDENT'; studentId: string }
  | { type: 'ADD_ROLE'; role: Role }
  | { type: 'UPDATE_ROLE'; roleId: string; patch: Partial<Role> }
  | { type: 'REMOVE_ROLE'; roleId: string }
  | { type: 'SET_ASSIGNMENT'; assignment: AssignmentResult; message: string }
  | { type: 'SET_DOCUMENT'; document: AppDocument; message: string }
  | { type: 'SWAP_ASSIGNMENTS'; firstSlotId: string; secondSlotId: string; message: string }
  | { type: 'MOVE_STUDENT_TO_SLOT'; studentId: string; targetSlotId: string; message: string }
  | { type: 'MOVE_STUDENT_TO_UNASSIGNED'; slotId: string; message: string }
  | { type: 'UNDO'; message: string }
  | { type: 'SET_NOTICE'; notice: AppNotice }
  | { type: 'MARK_ACTION'; message: string };
