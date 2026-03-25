import type { AssignmentSlot } from '@/entities/assignment/types';
import type { Role } from '@/entities/role/types';
import type { AppDocument } from '@/entities/schedule-set/types';
import type { Student } from '@/entities/student/types';

export type AssignmentRow = {
  role: Role;
  slots: Array<{
    slot: AssignmentSlot;
    student: Student | null;
  }>;
  shortageCount: number;
};

export const selectStudentMap = (document: AppDocument): Record<string, Student> =>
  Object.fromEntries(document.students.map((student) => [student.id, student]));

export const selectRoleMap = (document: AppDocument): Record<string, Role> =>
  Object.fromEntries(document.roles.map((role) => [role.id, role]));

export const selectActiveStudents = (document: AppDocument): Student[] =>
  document.students.filter((student) => student.isActive);

export const selectAssignmentRows = (document: AppDocument): AssignmentRow[] => {
  if (!document.currentAssignment) {
    return [];
  }

  const studentMap = selectStudentMap(document);

  return document.roles.map((role) => {
    const slots = document.currentAssignment!.slots
      .filter((slot) => slot.roleId === role.id)
      .sort((left, right) => left.order - right.order)
      .map((slot) => ({
        slot,
        student: slot.assignedStudentId ? studentMap[slot.assignedStudentId] ?? null : null,
      }));

    return {
      role,
      slots,
      shortageCount: slots.filter((entry) => entry.student === null).length,
    };
  });
};

export const selectUnassignedStudents = (document: AppDocument): Student[] => {
  if (!document.currentAssignment) {
    return [];
  }

  const studentMap = selectStudentMap(document);

  return document.currentAssignment.unassignedStudentIds
    .map((studentId) => studentMap[studentId])
    .filter((student): student is Student => Boolean(student));
};

export const selectSlotOptions = (document: AppDocument): Array<{
  slotId: string;
  label: string;
  isEmpty: boolean;
}> => {
  if (!document.currentAssignment) {
    return [];
  }

  const roleMap = selectRoleMap(document);
  const studentMap = selectStudentMap(document);

  const roleOrder = new Map(document.roles.map((role, index) => [role.id, index]));

  return document.currentAssignment.slots
    .slice()
    .sort(
      (left, right) =>
        (roleOrder.get(left.roleId) ?? Number.MAX_SAFE_INTEGER) -
          (roleOrder.get(right.roleId) ?? Number.MAX_SAFE_INTEGER) || left.order - right.order,
    )
    .map((slot) => {
      const roleName = roleMap[slot.roleId]?.name ?? '알 수 없는 역할';
      const studentName = slot.assignedStudentId ? studentMap[slot.assignedStudentId]?.name ?? '알 수 없음' : '빈 슬롯';

      return {
        slotId: slot.id,
        label: `${roleName} ${slot.order}번 - ${studentName}`,
        isEmpty: slot.assignedStudentId === null,
      };
    });
};
