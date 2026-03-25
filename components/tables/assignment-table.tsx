import type { AssignmentRow } from '@/store/selectors';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

type AssignmentTableProps = {
  rows: AssignmentRow[];
  onMoveToUnassigned: (slotId: string) => void;
};

export const AssignmentTable = ({ rows, onMoveToUnassigned }: AssignmentTableProps) => (
  <div className="overflow-x-auto">
    <table className="min-w-full border-separate border-spacing-y-3">
      <thead>
        <tr className="text-left text-sm text-slate-500">
          <th className="px-3">역할명</th>
          <th className="px-3">배정 인원</th>
          <th className="px-3">비고</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.role.id} className="rounded-2xl bg-slate-50 align-top">
            <td className="rounded-l-2xl px-3 py-4">
              <div className="font-semibold text-ink">{row.role.name}</div>
              <div className="mt-1 text-xs text-slate-500">필요 인원 {row.role.requiredCount}명</div>
            </td>
            <td className="px-3 py-4">
              <div className="space-y-2">
                {row.slots.map(({ slot, student }) => (
                  <div
                    key={slot.id}
                    className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-2">
                      <Badge tone={student ? 'success' : 'warning'}>{slot.order}번</Badge>
                      <span className="text-sm text-slate-700">{student ? student.name : '미충족 슬롯'}</span>
                    </div>
                    {student ? (
                      <Button variant="ghost" className="justify-start px-0 py-0 text-xs sm:justify-center" onClick={() => onMoveToUnassigned(slot.id)}>
                        미배정으로 이동
                      </Button>
                    ) : null}
                  </div>
                ))}
              </div>
            </td>
            <td className="rounded-r-2xl px-3 py-4">
              <div className="space-y-2 text-sm text-slate-600">
                {row.role.note ? <p>{row.role.note}</p> : <p>메모 없음</p>}
                {row.shortageCount > 0 ? <Badge tone="warning">부족 {row.shortageCount}명</Badge> : <Badge tone="success">충족 완료</Badge>}
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
