import type { AppDocument } from '@/entities/schedule-set/types';
import { createRole } from '@/entities/role/model';
import { createStudent } from '@/entities/student/model';
import { getNowIso } from '@/lib/date/get-now-iso';

export const APP_NAME = '청소당번 랜덤 배정';
export const APP_VERSION = 1;
export const APP_STORAGE_KEY = 'clean-duty-randomizer.document';
export const APP_AUTOSAVE_DELAY = 300;

export const DASHBOARD_SECTIONS = [
  { id: 'students', label: '학생 관리', icon: 'group', href: '/students' },
  { id: 'roles', label: '역할 관리', icon: 'cleaning_services', href: '/roles' },
  { id: 'results', label: '배정 결과', icon: 'assignment_turned_in', href: '/results' },
  { id: 'assign', label: '배정 실행', icon: 'shuffle', href: '/assign' },
  { id: 'files', label: '파일 추출', icon: 'folder_open', href: '/files' },
] as const;

export type DashboardSectionId = (typeof DASHBOARD_SECTIONS)[number]['id'];
export const DASHBOARD_SECTION_IDS = DASHBOARD_SECTIONS.map((section) => section.id) as DashboardSectionId[];

export const SAMPLE_STUDENTS = [
  createStudent({ id: 'student-1', name: '김하준', note: '창가 줄' }),
  createStudent({ id: 'student-2', name: '박서윤' }),
  createStudent({ id: 'student-3', name: '이도윤' }),
  createStudent({ id: 'student-4', name: '최지우' }),
  createStudent({ id: 'student-5', name: '정민서' }),
  createStudent({ id: 'student-6', name: '윤지후' }),
];

export const SAMPLE_ROLES = [
  createRole({ id: 'role-1', name: '칠판', requiredCount: 1 }),
  createRole({ id: 'role-2', name: '바닥', requiredCount: 2 }),
  createRole({ id: 'role-3', name: '분리수거', requiredCount: 1 }),
  createRole({ id: 'role-4', name: '창문', requiredCount: 1 }),
];

export const createSampleDocument = (): AppDocument => ({
  version: APP_VERSION,
  savedAt: getNowIso(),
  students: SAMPLE_STUDENTS,
  roles: SAMPLE_ROLES,
  currentAssignment: null,
});
