'use client';

import { useAppStore } from '@/store/app-store';

export const useStudents = () => {
  const { state, actions } = useAppStore();

  return {
    students: state.document.students,
    addStudent: actions.addStudent,
    addStudentsBulk: actions.addStudentsBulk,
    updateStudent: actions.updateStudent,
    removeStudent: actions.removeStudent,
  };
};
