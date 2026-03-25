export type AssignmentSlot = {
  id: string;
  roleId: string;
  assignedStudentId: string | null;
  order: number;
};

export type AssignmentResult = {
  id: string;
  createdAt: string;
  slots: AssignmentSlot[];
  unassignedStudentIds: string[];
};

export type AssignmentLocation =
  | {
      type: 'slot';
      slotId: string;
    }
  | {
      type: 'unassigned';
      studentId: string;
    };
