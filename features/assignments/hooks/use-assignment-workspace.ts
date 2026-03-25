'use client';

import { useAppStore } from '@/store/app-store';
import { selectAssignmentRows, selectUnassignedStudents } from '@/store/selectors';

import { getAssignmentSummary } from '../utils/get-assignment-summary';

export const useAssignmentWorkspace = () => {
  const { state, actions } = useAppStore();

  return {
    assignment: state.document.currentAssignment,
    rows: selectAssignmentRows(state.document),
    unassignedStudents: selectUnassignedStudents(state.document),
    summary: getAssignmentSummary(state.document),
    lastAction: state.ui.lastAction,
    undoLastChange: actions.undoLastChange,
    generateAssignments: actions.generateAssignments,
    swapAssignments: actions.swapAssignments,
    moveStudentToSlot: actions.moveStudentToSlot,
    moveStudentToUnassigned: actions.moveStudentToUnassigned,
    loadSampleData: actions.loadSampleData,
  };
};
