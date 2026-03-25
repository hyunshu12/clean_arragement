import { describe, expect, it } from 'vitest';

import { validateAppDocument } from '@/lib/validation/app-document';

describe('import validation', () => {
  it('accepts a valid app document', () => {
    const result = validateAppDocument({
      version: 1,
      savedAt: '2026-03-24T10:00:00.000Z',
      students: [{ id: 'student-1', name: '김하준', isActive: true }],
      roles: [{ id: 'role-1', name: '칠판', requiredCount: 1 }],
      currentAssignment: {
        id: 'assignment-1',
        createdAt: '2026-03-24T10:00:00.000Z',
        slots: [{ id: 'slot-1', roleId: 'role-1', assignedStudentId: 'student-1', order: 1 }],
        unassignedStudentIds: [],
      },
    });

    expect(result.success).toBe(true);
  });

  it('rejects malformed documents', () => {
    const result = validateAppDocument({
      version: '1',
      savedAt: 1,
      students: [],
      roles: [{ id: 'role-1', name: '칠판', requiredCount: 0 }],
      currentAssignment: null,
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errors.length).toBeGreaterThan(0);
    }
  });
});
