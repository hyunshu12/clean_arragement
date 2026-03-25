'use client';

import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  type Dispatch,
  type PropsWithChildren,
} from 'react';

import { APP_VERSION, createSampleDocument } from '@/constants/app';
import { MESSAGES } from '@/constants/messages';
import { generateAssignmentResult } from '@/features/assignments/services/assignment-engine';
import { createRole } from '@/entities/role/model';
import type { Role } from '@/entities/role/types';
import { createEmptyDocument } from '@/entities/schedule-set/model';
import type { AppDocument } from '@/entities/schedule-set/types';
import { createStudent } from '@/entities/student/model';
import type { Student } from '@/entities/student/types';
import { getNowIso } from '@/lib/date/get-now-iso';
import { loadDocumentFromStorage } from '@/persistence/storage';

import type { AppAction, AppNotice } from './actions';

type AppState = {
  document: AppDocument;
  previousDocument: AppDocument | null;
  ui: {
    hydrated: boolean;
    notice: AppNotice | null;
    lastAction: string | null;
  };
};

type AppStoreContextValue = {
  state: AppState;
  dispatch: Dispatch<AppAction>;
  actions: {
    addStudent: () => void;
    addStudentsBulk: (names: string[]) => void;
    updateStudent: (studentId: string, patch: Partial<Student>) => void;
    removeStudent: (studentId: string) => void;
    addRole: () => void;
    addRolesBulk: (roles: Array<{ name: string; requiredCount: number; note?: string }>) => void;
    updateRole: (roleId: string, patch: Partial<Role>) => void;
    removeRole: (roleId: string) => void;
    generateAssignments: () => void;
    swapAssignments: (firstSlotId: string, secondSlotId: string) => void;
    moveStudentToSlot: (studentId: string, targetSlotId: string) => void;
    moveStudentToUnassigned: (slotId: string) => void;
    undoLastChange: () => void;
    importDocument: (document: AppDocument) => void;
    exportDocument: () => AppDocument;
    loadSampleData: () => void;
    clearNotice: () => void;
  };
};

const touchDocument = (document: AppDocument): AppDocument => ({
  ...document,
  version: APP_VERSION,
  savedAt: getNowIso(),
});

const resetAssignment = (document: AppDocument): AppDocument => ({
  ...document,
  currentAssignment: null,
});

const initialState: AppState = {
  document: createEmptyDocument(),
  previousDocument: null,
  ui: {
    hydrated: false,
    notice: null,
    lastAction: null,
  },
};

const withNotice = (state: AppState, message: string, kind: AppNotice['kind'] = 'success'): AppState => ({
  ...state,
  ui: {
    ...state.ui,
    notice: { kind, message },
    lastAction: message,
  },
});

const reducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'HYDRATE': {
      const nextDocument = action.document ? touchDocument(action.document) : state.document;

      return {
        ...state,
        document: nextDocument,
        ui: {
          ...state.ui,
          hydrated: true,
          notice: action.document ? { kind: 'info', message: MESSAGES.autosaveRestored } : null,
          lastAction: action.document ? MESSAGES.autosaveRestored : state.ui.lastAction,
        },
      };
    }

    case 'DISMISS_NOTICE':
      return {
        ...state,
        ui: {
          ...state.ui,
          notice: null,
        },
      };

    case 'SET_NOTICE':
      return {
        ...state,
        ui: {
          ...state.ui,
          notice: action.notice,
        },
      };

    case 'MARK_ACTION':
      return {
        ...state,
        ui: {
          ...state.ui,
          lastAction: action.message,
        },
      };

    case 'ADD_STUDENT': {
      const nextDocument = touchDocument(
        resetAssignment({
          ...state.document,
          students: [...state.document.students, action.student],
        }),
      );

      return withNotice(
        {
          ...state,
          document: nextDocument,
          previousDocument: state.document,
        },
        '학생을 추가했습니다.',
      );
    }

    case 'UPDATE_STUDENT': {
      const existingStudent = state.document.students.find((student) => student.id === action.studentId);
      if (!existingStudent) {
        return state;
      }

      const shouldReset = action.patch.isActive !== undefined && action.patch.isActive !== existingStudent.isActive;
      const nextDocument = touchDocument(
        shouldReset
          ? resetAssignment({
              ...state.document,
              students: state.document.students.map((student) =>
                student.id === action.studentId ? { ...student, ...action.patch } : student,
              ),
            })
          : {
              ...state.document,
              students: state.document.students.map((student) =>
                student.id === action.studentId ? { ...student, ...action.patch } : student,
              ),
            },
      );

      return {
        ...state,
        document: nextDocument,
        previousDocument: state.document,
      };
    }

    case 'REMOVE_STUDENT': {
      const nextDocument = touchDocument(
        resetAssignment({
          ...state.document,
          students: state.document.students.filter((student) => student.id !== action.studentId),
        }),
      );

      return withNotice(
        {
          ...state,
          document: nextDocument,
          previousDocument: state.document,
        },
        '학생을 삭제했습니다.',
      );
    }

    case 'ADD_ROLE': {
      const nextDocument = touchDocument(
        resetAssignment({
          ...state.document,
          roles: [...state.document.roles, action.role],
        }),
      );

      return withNotice(
        {
          ...state,
          document: nextDocument,
          previousDocument: state.document,
        },
        '역할을 추가했습니다.',
      );
    }

    case 'UPDATE_ROLE': {
      const existingRole = state.document.roles.find((role) => role.id === action.roleId);
      if (!existingRole) {
        return state;
      }

      const shouldReset =
        action.patch.requiredCount !== undefined && action.patch.requiredCount !== existingRole.requiredCount;
      const nextDocument = touchDocument(
        shouldReset
          ? resetAssignment({
              ...state.document,
              roles: state.document.roles.map((role) =>
                role.id === action.roleId ? { ...role, ...action.patch } : role,
              ),
            })
          : {
              ...state.document,
              roles: state.document.roles.map((role) =>
                role.id === action.roleId ? { ...role, ...action.patch } : role,
              ),
            },
      );

      return {
        ...state,
        document: nextDocument,
        previousDocument: state.document,
      };
    }

    case 'REMOVE_ROLE': {
      const nextDocument = touchDocument(
        resetAssignment({
          ...state.document,
          roles: state.document.roles.filter((role) => role.id !== action.roleId),
        }),
      );

      return withNotice(
        {
          ...state,
          document: nextDocument,
          previousDocument: state.document,
        },
        '역할을 삭제했습니다.',
      );
    }

    case 'SET_ASSIGNMENT': {
      const nextDocument = touchDocument({
        ...state.document,
        currentAssignment: action.assignment,
      });

      return withNotice(
        {
          ...state,
          document: nextDocument,
          previousDocument: state.document,
        },
        action.message,
      );
    }

    case 'SET_DOCUMENT':
      return withNotice(
        {
          ...state,
          document: touchDocument(action.document),
          previousDocument: state.document,
        },
        action.message,
      );

    case 'SWAP_ASSIGNMENTS': {
      if (!state.document.currentAssignment) {
        return state;
      }

      const nextSlots = state.document.currentAssignment.slots.map((slot) => {
        if (slot.id === action.firstSlotId) {
          const secondSlot = state.document.currentAssignment?.slots.find(
            (candidate) => candidate.id === action.secondSlotId,
          );
          return {
            ...slot,
            assignedStudentId: secondSlot?.assignedStudentId ?? slot.assignedStudentId,
          };
        }

        if (slot.id === action.secondSlotId) {
          const firstSlot = state.document.currentAssignment?.slots.find(
            (candidate) => candidate.id === action.firstSlotId,
          );
          return {
            ...slot,
            assignedStudentId: firstSlot?.assignedStudentId ?? slot.assignedStudentId,
          };
        }

        return slot;
      });

      return withNotice(
        {
          ...state,
          document: touchDocument({
            ...state.document,
            currentAssignment: {
              ...state.document.currentAssignment,
              slots: nextSlots,
            },
          }),
          previousDocument: state.document,
        },
        action.message,
      );
    }

    case 'MOVE_STUDENT_TO_SLOT': {
      const assignment = state.document.currentAssignment;
      if (!assignment) {
        return state;
      }

      const targetSlot = assignment.slots.find((slot) => slot.id === action.targetSlotId);

      if (!targetSlot || targetSlot.assignedStudentId !== null) {
        return withNotice(state, '빈 슬롯으로만 이동할 수 있습니다.', 'error');
      }

      const sourceSlot = assignment.slots.find((slot) => slot.assignedStudentId === action.studentId);
      const isUnassignedStudent = assignment.unassignedStudentIds.includes(action.studentId);

      if (!sourceSlot && !isUnassignedStudent) {
        return withNotice(state, '이동할 학생을 찾을 수 없습니다.', 'error');
      }

      const nextSlots = assignment.slots.map((slot) => {
        if (slot.id === action.targetSlotId) {
          return { ...slot, assignedStudentId: action.studentId };
        }

        if (slot.id === sourceSlot?.id) {
          return { ...slot, assignedStudentId: null };
        }

        return slot;
      });

      const nextUnassignedStudentIds = isUnassignedStudent
        ? assignment.unassignedStudentIds.filter((studentId) => studentId !== action.studentId)
        : assignment.unassignedStudentIds;

      return withNotice(
        {
          ...state,
          document: touchDocument({
            ...state.document,
            currentAssignment: {
              ...assignment,
              slots: nextSlots,
              unassignedStudentIds: nextUnassignedStudentIds,
            },
          }),
          previousDocument: state.document,
        },
        action.message,
      );
    }

    case 'MOVE_STUDENT_TO_UNASSIGNED': {
      const assignment = state.document.currentAssignment;
      if (!assignment) {
        return state;
      }

      const sourceSlot = assignment.slots.find((slot) => slot.id === action.slotId);

      if (!sourceSlot?.assignedStudentId) {
        return withNotice(state, '이동할 학생이 없는 슬롯입니다.', 'error');
      }

      return withNotice(
        {
          ...state,
          document: touchDocument({
            ...state.document,
            currentAssignment: {
              ...assignment,
              slots: assignment.slots.map((slot) =>
                slot.id === sourceSlot.id ? { ...slot, assignedStudentId: null } : slot,
              ),
              unassignedStudentIds: [...assignment.unassignedStudentIds, sourceSlot.assignedStudentId],
            },
          }),
          previousDocument: state.document,
        },
        action.message,
      );
    }

    case 'UNDO': {
      if (!state.previousDocument) {
        return withNotice(state, '되돌릴 작업이 없습니다.', 'info');
      }

      return withNotice(
        {
          ...state,
          document: touchDocument(state.previousDocument),
          previousDocument: null,
        },
        action.message,
      );
    }

    default:
      return state;
  }
};

const AppStoreContext = createContext<AppStoreContextValue | null>(null);

export const AppStoreProvider = ({ children }: PropsWithChildren) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    dispatch({ type: 'HYDRATE', document: loadDocumentFromStorage() });
  }, []);

  const actions: AppStoreContextValue['actions'] = {
    addStudent: () => {
      dispatch({ type: 'ADD_STUDENT', student: createStudent({ name: '새 학생' }) });
    },
    addStudentsBulk: (names) => {
      names.forEach((name) => {
        dispatch({ type: 'ADD_STUDENT', student: createStudent({ name }) });
      });
    },
    updateStudent: (studentId, patch) => {
      dispatch({ type: 'UPDATE_STUDENT', studentId, patch });
    },
    removeStudent: (studentId) => {
      dispatch({ type: 'REMOVE_STUDENT', studentId });
    },
    addRole: () => {
      dispatch({ type: 'ADD_ROLE', role: createRole({ name: '새 역할', requiredCount: 1 }) });
    },
    addRolesBulk: (roles) => {
      roles.forEach((role) => {
        dispatch({
          type: 'ADD_ROLE',
          role: createRole({ name: role.name, requiredCount: role.requiredCount, note: role.note }),
        });
      });
    },
    updateRole: (roleId, patch) => {
      dispatch({ type: 'UPDATE_ROLE', roleId, patch });
    },
    removeRole: (roleId) => {
      dispatch({ type: 'REMOVE_ROLE', roleId });
    },
    generateAssignments: () => {
      const activeStudents = state.document.students.filter((student) => student.isActive);
      const validRoles = state.document.roles.filter((role) => role.requiredCount > 0);

      if (activeStudents.length === 0) {
        dispatch({ type: 'SET_NOTICE', notice: { kind: 'error', message: MESSAGES.emptyStudents } });
        return;
      }

      if (validRoles.length === 0) {
        dispatch({ type: 'SET_NOTICE', notice: { kind: 'error', message: MESSAGES.emptyRoles } });
        return;
      }

      dispatch({
        type: 'SET_ASSIGNMENT',
        assignment: generateAssignmentResult(state.document.students, state.document.roles),
        message: MESSAGES.generateSuccess,
      });
    },
    swapAssignments: (firstSlotId, secondSlotId) => {
      dispatch({
        type: 'SWAP_ASSIGNMENTS',
        firstSlotId,
        secondSlotId,
        message: MESSAGES.swapSuccess,
      });
    },
    moveStudentToSlot: (studentId, targetSlotId) => {
      dispatch({
        type: 'MOVE_STUDENT_TO_SLOT',
        studentId,
        targetSlotId,
        message: MESSAGES.moveSuccess,
      });
    },
    moveStudentToUnassigned: (slotId) => {
      dispatch({
        type: 'MOVE_STUDENT_TO_UNASSIGNED',
        slotId,
        message: MESSAGES.moveSuccess,
      });
    },
    undoLastChange: () => {
      dispatch({
        type: 'UNDO',
        message: MESSAGES.undoSuccess,
      });
    },
    importDocument: (document) => {
      dispatch({ type: 'SET_DOCUMENT', document, message: MESSAGES.importSuccess });
    },
    exportDocument: () => touchDocument(state.document),
    loadSampleData: () => {
      dispatch({ type: 'SET_DOCUMENT', document: createSampleDocument(), message: '샘플 데이터를 불러왔습니다.' });
    },
    clearNotice: () => {
      dispatch({ type: 'DISMISS_NOTICE' });
    },
  };

  const value: AppStoreContextValue = {
    state,
    dispatch,
    actions,
  };

  return <AppStoreContext.Provider value={value}>{children}</AppStoreContext.Provider>;
};

export const useAppStore = (): AppStoreContextValue => {
  const context = useContext(AppStoreContext);

  if (!context) {
    throw new Error('AppStoreProvider 내부에서 useAppStore를 사용해야 합니다.');
  }

  return context;
};
