import { describe, expect, it } from 'vitest';

import { createRole } from '@/entities/role/model';
import { createStudent } from '@/entities/student/model';
import {
  buildAssignmentSlots,
  calculateRoleShortage,
  generateAssignmentResult,
} from '@/features/assignments/services/assignment-engine';

describe('assignment engine', () => {
  it('creates slots based on required counts', () => {
    const roles = [
      createRole({ id: 'role-1', name: '칠판', requiredCount: 1 }),
      createRole({ id: 'role-2', name: '바닥', requiredCount: 2 }),
    ];

    const slots = buildAssignmentSlots(roles);

    expect(slots).toHaveLength(3);
    expect(slots.filter((slot) => slot.roleId === 'role-2')).toHaveLength(2);
  });

  it('assigns only active students and leaves extras as unassigned', () => {
    const students = [
      createStudent({ id: 'student-1', name: '가', isActive: true }),
      createStudent({ id: 'student-2', name: '나', isActive: true }),
      createStudent({ id: 'student-3', name: '다', isActive: false }),
      createStudent({ id: 'student-4', name: '라', isActive: true }),
    ];
    const roles = [createRole({ id: 'role-1', name: '복도', requiredCount: 2 })];
    const randomValues = [0.9, 0.2, 0.1];
    let index = 0;

    const result = generateAssignmentResult(students, roles, () => randomValues[index++] ?? 0);

    expect(result.slots).toHaveLength(2);
    expect(result.slots.every((slot) => slot.assignedStudentId !== 'student-3')).toBe(true);
    expect(result.unassignedStudentIds).toHaveLength(1);
  });

  it('keeps null slots when demand exceeds active students', () => {
    const students = [createStudent({ id: 'student-1', name: '가', isActive: true })];
    const roles = [createRole({ id: 'role-1', name: '복도', requiredCount: 3 })];

    const result = generateAssignmentResult(students, roles, () => 0);
    const shortage = calculateRoleShortage(roles, result);

    expect(result.slots.filter((slot) => slot.assignedStudentId === null)).toHaveLength(2);
    expect(shortage['role-1']).toBe(2);
  });
});
