import { describe, expect, it } from 'vitest';

import { convertAssignmentToCsv } from '@/lib/csv/assignment-to-csv';

describe('csv export', () => {
  it('includes BOM and role-based rows', () => {
    const csv = convertAssignmentToCsv(
      [{ id: 'role-1', name: '칠판', requiredCount: 1 }],
      [{ id: 'student-1', name: '김하준', isActive: true }],
      {
        id: 'assignment-1',
        createdAt: '2026-03-24T10:00:00.000Z',
        slots: [{ id: 'slot-1', roleId: 'role-1', assignedStudentId: 'student-1', order: 1 }],
        unassignedStudentIds: [],
      },
    );

    expect(csv.startsWith('\uFEFF')).toBe(true);
    expect(csv).toContain('"칠판","김하준",""');
  });
});
