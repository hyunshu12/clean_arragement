import { createAssignmentSlot } from '@/entities/assignment/model';
import type { AssignmentResult, AssignmentSlot } from '@/entities/assignment/types';
import type { Role } from '@/entities/role/types';
import type { Student } from '@/entities/student/types';
import { getNowIso } from '@/lib/date/get-now-iso';
import { createId } from '@/lib/ids/create-id';
import { shuffleArray } from '@/lib/random/shuffle-array';

export const buildAssignmentSlots = (roles: Role[]): AssignmentSlot[] =>
  roles.flatMap((role) =>
    Array.from({ length: role.requiredCount }, (_, index) => createAssignmentSlot(role.id, index + 1)),
  );

export const generateAssignmentResult = (
  students: Student[],
  roles: Role[],
  randomFn: () => number = Math.random,
): AssignmentResult => {
  const activeStudents = students.filter((student) => student.isActive);
  const shuffledStudents = shuffleArray(activeStudents, randomFn);
  const slots = buildAssignmentSlots(roles);

  const nextSlots = slots.map((slot, index) => ({
    ...slot,
    assignedStudentId: shuffledStudents[index]?.id ?? null,
  }));

  return {
    id: createId('assignment'),
    createdAt: getNowIso(),
    slots: nextSlots,
    unassignedStudentIds: shuffledStudents.slice(nextSlots.length).map((student) => student.id),
  };
};

export const calculateRoleShortage = (roles: Role[], assignment: AssignmentResult | null): Record<string, number> => {
  if (!assignment) {
    return {};
  }

  return roles.reduce<Record<string, number>>((accumulator, role) => {
    const fulfilled = assignment.slots.filter(
      (slot) => slot.roleId === role.id && slot.assignedStudentId !== null,
    ).length;

    accumulator[role.id] = Math.max(role.requiredCount - fulfilled, 0);
    return accumulator;
  }, {});
};
