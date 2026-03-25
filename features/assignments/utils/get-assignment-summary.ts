import type { AppDocument } from '@/entities/schedule-set/types';
import { selectActiveStudents, selectAssignmentRows, selectUnassignedStudents } from '@/store/selectors';

export const getAssignmentSummary = (document: AppDocument) => {
  const activeStudents = selectActiveStudents(document);
  const assignmentRows = selectAssignmentRows(document);
  const unassignedStudents = selectUnassignedStudents(document);
  const totalRequiredSlots = document.roles.reduce((total, role) => total + role.requiredCount, 0);
  const shortageRoles = assignmentRows.filter((row) => row.shortageCount > 0);
  const emptySlotCount = shortageRoles.reduce((total, row) => total + row.shortageCount, 0);

  return {
    activeStudentCount: activeStudents.length,
    totalRequiredSlots,
    unassignedCount: unassignedStudents.length,
    emptySlotCount,
    shortageRoles,
  };
};
