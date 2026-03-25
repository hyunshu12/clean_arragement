import type { AssignmentResult, AssignmentSlot } from '@/entities/assignment/types';
import type { Role } from '@/entities/role/types';
import type { AppDocument } from '@/entities/schedule-set/types';
import type { Student } from '@/entities/student/types';

type ValidationSuccess<T> = {
  success: true;
  data: T;
};

type ValidationFailure = {
  success: false;
  errors: string[];
};

export type ValidationResult<T> = ValidationSuccess<T> | ValidationFailure;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const isOptionalString = (value: unknown): value is string | undefined =>
  value === undefined || typeof value === 'string';

const isStudent = (value: unknown): value is Student =>
  isRecord(value) &&
  typeof value.id === 'string' &&
  typeof value.name === 'string' &&
  typeof value.isActive === 'boolean' &&
  isOptionalString(value.note);

const isRole = (value: unknown): value is Role =>
  isRecord(value) &&
  typeof value.id === 'string' &&
  typeof value.name === 'string' &&
  typeof value.requiredCount === 'number' &&
  Number.isInteger(value.requiredCount) &&
  value.requiredCount >= 1 &&
  isOptionalString(value.note);

const isAssignmentSlot = (value: unknown): value is AssignmentSlot =>
  isRecord(value) &&
  typeof value.id === 'string' &&
  typeof value.roleId === 'string' &&
  (typeof value.assignedStudentId === 'string' || value.assignedStudentId === null) &&
  typeof value.order === 'number' &&
  Number.isInteger(value.order);

const isAssignmentResult = (value: unknown): value is AssignmentResult =>
  isRecord(value) &&
  typeof value.id === 'string' &&
  typeof value.createdAt === 'string' &&
  Array.isArray(value.slots) &&
  value.slots.every(isAssignmentSlot) &&
  Array.isArray(value.unassignedStudentIds) &&
  value.unassignedStudentIds.every((studentId) => typeof studentId === 'string');

export const validateAppDocument = (value: unknown): ValidationResult<AppDocument> => {
  if (!isRecord(value)) {
    return { success: false, errors: ['문서 최상위 구조가 객체가 아닙니다.'] };
  }

  const errors: string[] = [];

  if (typeof value.version !== 'number') {
    errors.push('version은 숫자여야 합니다.');
  }

  if (typeof value.savedAt !== 'string') {
    errors.push('savedAt은 문자열이어야 합니다.');
  }

  if (!Array.isArray(value.students) || !value.students.every(isStudent)) {
    errors.push('students 배열 구조가 올바르지 않습니다.');
  }

  if (!Array.isArray(value.roles) || !value.roles.every(isRole)) {
    errors.push('roles 배열 구조가 올바르지 않습니다.');
  }

  if (value.currentAssignment !== null && value.currentAssignment !== undefined && !isAssignmentResult(value.currentAssignment)) {
    errors.push('currentAssignment 구조가 올바르지 않습니다.');
  }

  if (errors.length > 0) {
    return { success: false, errors };
  }

  return {
    success: true,
    data: {
      version: value.version as number,
      savedAt: value.savedAt as string,
      students: value.students as Student[],
      roles: value.roles as Role[],
      currentAssignment: (value.currentAssignment as AssignmentResult | null | undefined) ?? null,
    },
  };
};
