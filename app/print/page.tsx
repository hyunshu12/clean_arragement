'use client';

import { useEffect } from 'react';

import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { formatDateTime } from '@/lib/date/format-date-time';
import { useAppStore } from '@/store/app-store';
import { selectAssignmentRows, selectUnassignedStudents } from '@/store/selectors';

export default function PrintPage() {
  const { state } = useAppStore();
  const rows = selectAssignmentRows(state.document);
  const unassignedStudents = selectUnassignedStudents(state.document);

  useEffect(() => {
    document.title = '청소당번 배정표 인쇄';
  }, []);

  if (!state.document.currentAssignment) {
    return (
      <main className="mx-auto min-h-screen max-w-5xl px-4 py-8">
        <EmptyState title="인쇄할 배정 결과가 없습니다." description="메인 화면에서 먼저 배정을 생성해 주세요." />
      </main>
    );
  }

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-4 py-8 print:px-0 print:py-4">
      <div className="mb-6 flex items-center justify-between print:hidden">
        <Button onClick={() => window.print()}>지금 인쇄</Button>
        <p className="text-sm text-slate-500">새 창에서 여는 인쇄 전용 보기입니다.</p>
      </div>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft print:rounded-none print:border-none print:shadow-none">
        <header className="border-b border-slate-200 pb-4">
          <h1 className="text-2xl font-semibold text-ink">청소당번 배정표</h1>
          <p className="mt-2 text-sm text-slate-600">
            생성일시: {formatDateTime(state.document.currentAssignment.createdAt)}
          </p>
        </header>

        <table className="mt-6 min-w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-left text-slate-600">
              <th className="px-3 py-2">역할명</th>
              <th className="px-3 py-2">배정 인원</th>
              <th className="px-3 py-2">비고</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.role.id} className="border-b border-slate-100 align-top">
                <td className="px-3 py-3 font-medium text-ink">{row.role.name}</td>
                <td className="px-3 py-3">
                  {row.slots.map(({ slot, student }) => (
                    <div key={slot.id}>
                      {slot.order}. {student?.name ?? '미충족 슬롯'}
                    </div>
                  ))}
                </td>
                <td className="px-3 py-3 text-slate-600">
                  {row.shortageCount > 0 ? `부족 ${row.shortageCount}명` : row.role.note ?? '-'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <section className="mt-6">
          <h2 className="text-base font-semibold text-ink">미배정 학생</h2>
          <p className="mt-2 text-sm text-slate-600">
            {unassignedStudents.length > 0
              ? unassignedStudents.map((student) => student.name).join(', ')
              : '현재 미배정 학생이 없습니다.'}
          </p>
        </section>
      </section>
    </main>
  );
}
