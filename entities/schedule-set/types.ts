import type { AssignmentResult } from '@/entities/assignment/types';
import type { Role } from '@/entities/role/types';
import type { Student } from '@/entities/student/types';

export type AppDocument = {
  version: number;
  savedAt: string;
  students: Student[];
  roles: Role[];
  currentAssignment: AssignmentResult | null;
};

export type ScheduleSet = {
  id: string;
  name: string;
  createdAt: string;
  documents: AppDocument[];
};
