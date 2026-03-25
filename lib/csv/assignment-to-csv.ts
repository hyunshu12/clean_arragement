import type { AssignmentResult } from '@/entities/assignment/types';
import type { Role } from '@/entities/role/types';
import type { Student } from '@/entities/student/types';

const CSV_BOM = '\uFEFF';

const escapeCsvCell = (value: string): string => {
  const normalized = value.replaceAll('"', '""');
  return `"${normalized}"`;
};

const buildRoleRow = (
  role: Role,
  assignment: AssignmentResult,
  students: Student[],
): string[] => {
  const slots = assignment.slots
    .filter((slot) => slot.roleId === role.id)
    .sort((left, right) => left.order - right.order);

  const assignedNames = slots.map((slot) => {
    if (!slot.assignedStudentId) {
      return '미충족 슬롯';
    }

    return students.find((student) => student.id === slot.assignedStudentId)?.name ?? '알 수 없음';
  });

  const fulfilledCount = slots.filter((slot) => slot.assignedStudentId !== null).length;
  const noteParts = [role.note].filter(Boolean);

  if (fulfilledCount < role.requiredCount) {
    noteParts.push(`부족 ${role.requiredCount - fulfilledCount}명`);
  }

  return [role.name, assignedNames.join(', '), noteParts.join(' | ')];
};

export const convertAssignmentToCsv = (
  roles: Role[],
  students: Student[],
  assignment: AssignmentResult | null,
): string => {
  const rows = [['역할명', '배정 인원', '비고']];

  if (assignment) {
    roles.forEach((role) => {
      rows.push(buildRoleRow(role, assignment, students));
    });

    if (assignment.unassignedStudentIds.length > 0) {
      const unassignedNames = assignment.unassignedStudentIds
        .map((studentId) => students.find((student) => student.id === studentId)?.name ?? '알 수 없음')
        .join(', ');

      rows.push(['미배정', unassignedNames, '역할 수요 초과 학생']);
    }
  }

  return `${CSV_BOM}${rows.map((row) => row.map(escapeCsvCell).join(',')).join('\n')}`;
};
