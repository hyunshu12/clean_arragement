import type { AppDocument } from '@/entities/schedule-set/types';
import { selectRoleMap, selectSlotOptions, selectStudentMap } from '@/store/selectors';

export const getOccupiedSlotOptions = (document: AppDocument) =>
  selectSlotOptions(document).filter((slot) => !slot.isEmpty);

export const getEmptySlotOptions = (document: AppDocument) =>
  selectSlotOptions(document).filter((slot) => slot.isEmpty);

export const getMovableStudentOptions = (document: AppDocument) => {
  if (!document.currentAssignment) {
    return [];
  }

  const studentMap = selectStudentMap(document);
  const roleMap = selectRoleMap(document);
  const assignedStudents = document.currentAssignment.slots
    .filter((slot) => slot.assignedStudentId)
    .map((slot) => {
      const student = studentMap[slot.assignedStudentId!];
      const role = roleMap[slot.roleId];
      if (!student) {
        return null;
      }

      return {
        studentId: student.id,
        label: `${student.name} (${role?.name ?? '역할'} ${slot.order}번)`,
      };
    })
    .filter((student): student is { studentId: string; label: string } => Boolean(student));

  const unassignedStudents = document.currentAssignment.unassignedStudentIds
    .map((studentId) => studentMap[studentId])
    .filter(Boolean)
    .map((student) => ({
      studentId: student!.id,
      label: `${student!.name} (미배정)`,
    }));

  return [...assignedStudents, ...unassignedStudents];
};
