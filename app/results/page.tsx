'use client';

import { AppShell, AppShellLink } from '@/components/layout/app-shell';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { AssignmentResults } from '@/features/assignments/components/assignment-results';
import { getAssignmentSummary } from '@/features/assignments/utils/get-assignment-summary';
import { useAppStore } from '@/store/app-store';
import { selectAssignmentRows, selectUnassignedStudents } from '@/store/selectors';

export default function ResultsPage() {
  const { state } = useAppStore();
  const summary = getAssignmentSummary(state.document);
  const rows = selectAssignmentRows(state.document);
  const unassignedStudents = selectUnassignedStudents(state.document);
  const shortageRoles = rows.filter((row) => row.shortageCount > 0).slice(0, 4);

  return (
    <AppShell
      currentPage="results"
      eyebrow="Step 4"
      title="배정 결과를 확인하고 직접 조정하세요"
      description="자동 배정이 끝나면 역할 카드에서 바로 맞바꾸기와 이동을 진행할 수 있습니다. 빈 슬롯 채우기, 미배정 학생 처리, 최근 작업 되돌리기도 모두 이 화면에서 이어집니다."
      heroClassName="bg-gradient-to-br from-primary-fixed/60 via-white to-surface-container-lowest"
      heroGlowClassName="bg-primary/20"
      actions={
        <>
          <AppShellLink href="/assign">배정 다시 실행하기</AppShellLink>
          <AppShellLink href="/files" className="bg-surface-container-high">
            결과 저장 / 추출
          </AppShellLink>
        </>
      }
      supplementary={
        <Card title="결과 화면 안내" description="조정 흐름을 간단히 기억해 두면 더 빠르게 작업할 수 있습니다.">
          <div className="mb-4 flex flex-wrap gap-2">
            <Badge tone="success">{Math.max(summary.activeStudentCount - summary.unassignedCount, 0)}명 배정</Badge>
            <Badge tone={unassignedStudents.length > 0 ? 'warning' : 'default'}>
              미배정 {unassignedStudents.length}명
            </Badge>
            <Badge tone={summary.emptySlotCount > 0 ? 'danger' : 'default'}>
              미충족 {summary.emptySlotCount}칸
            </Badge>
          </div>
          <ul className="space-y-3 text-sm leading-6 text-on-surface-variant">
            <li>학생 카드의 교환 버튼을 누른 뒤 다른 학생을 선택하면 즉시 swap 됩니다.</li>
            <li>이동 버튼을 누른 뒤 빈 슬롯이나 미배정 학생을 선택해 배치를 조정할 수 있습니다.</li>
            <li>현재 배정이 없으면 먼저 배정 실행 화면에서 결과를 생성해 주세요.</li>
          </ul>
          <div className="mt-4 rounded-2xl bg-surface-container px-4 py-3 text-sm text-on-surface">
            현재 상태: {state.document.currentAssignment ? '배정 결과 있음' : '아직 배정 전'}
          </div>
        </Card>
      }
    >
      <div className="space-y-6">
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
          <AssignmentResults />
          <div className="space-y-6">
            <Card title="부족 역할 미리보기" description="빈 슬롯이 남아 있는 역할만 빠르게 추려 보여줍니다.">
              {shortageRoles.length > 0 ? (
                <div className="space-y-3">
                  {shortageRoles.map((row) => (
                    <div
                      key={row.role.id}
                      className="flex items-center justify-between rounded-2xl bg-surface-container px-4 py-3"
                    >
                      <div>
                        <p className="text-sm font-semibold text-on-surface">{row.role.name}</p>
                        <p className="text-xs text-on-surface-variant">{row.role.note ?? '메모 없음'}</p>
                      </div>
                      <Badge tone="danger">{row.shortageCount}칸 부족</Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-on-surface-variant">현재 부족 역할이 없습니다.</p>
              )}
            </Card>

            <Card title="미배정 학생 미리보기" description="결과 조정 전에 남은 학생을 한눈에 확인합니다.">
              {unassignedStudents.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {unassignedStudents.map((student) => (
                    <Badge key={student.id} tone="warning">
                      {student.name}
                    </Badge>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-on-surface-variant">현재 미배정 학생이 없습니다.</p>
              )}
            </Card>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
