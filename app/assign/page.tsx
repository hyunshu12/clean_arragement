'use client';

import { AppShell, AppShellLink } from '@/components/layout/app-shell';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { AssignmentRunner } from '@/features/assignments/components/assignment-runner';
import { getAssignmentSummary } from '@/features/assignments/utils/get-assignment-summary';
import { useAppStore } from '@/store/app-store';

export default function AssignPage() {
  const { state } = useAppStore();
  const summary = getAssignmentSummary(state.document);
  const activeStudents = state.document.students.filter((student) => student.isActive).slice(0, 8);
  const rolePreview = state.document.roles.slice(0, 6);

  return (
    <AppShell
      currentPage="assign"
      eyebrow="Step 3"
      title="랜덤 배정을 실행하세요"
      description="학생과 역할이 준비되면 이 화면에서 즉시 랜덤 배정을 생성할 수 있습니다. 샘플 데이터 불러오기와 최근 작업 되돌리기도 여기서 바로 처리됩니다."
      heroClassName="bg-gradient-to-br from-secondary-fixed/70 via-white to-surface-container-lowest"
      heroGlowClassName="bg-secondary/20"
      actions={
        <>
          <AppShellLink href="/results">결과 화면 보기</AppShellLink>
          <AppShellLink href="/files" className="bg-surface-container-high">
            저장 / 추출 화면으로 이동
          </AppShellLink>
        </>
      }
      supplementary={
        <Card title="배정 판단 기준" description="배정 전에 꼭 확인하면 좋은 핵심 수치입니다.">
          <div className="space-y-3 text-sm text-on-surface-variant">
            <div className="rounded-2xl bg-surface-container px-4 py-3">
              활성 학생 {summary.activeStudentCount}명 / 필요 슬롯 {summary.totalRequiredSlots}칸
            </div>
            <div className="rounded-2xl bg-surface-container px-4 py-3">
              {summary.activeStudentCount > summary.totalRequiredSlots
                ? '학생 수가 더 많아 일부 학생이 미배정될 수 있습니다.'
                : summary.activeStudentCount < summary.totalRequiredSlots
                  ? '역할 수요가 더 많아 일부 슬롯이 비어 있게 됩니다.'
                  : '학생 수와 슬롯 수가 정확히 맞습니다.'}
            </div>
          </div>
        </Card>
      }
    >
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-6">
          <Card title="배정 직전 체크" description="배정하기 전에 꼭 보고 가면 좋은 핵심 단계입니다.">
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-surface-container px-4 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-outline">학생</p>
                <p className="mt-2 text-sm font-semibold text-on-surface">활성 여부 확인</p>
                <p className="mt-2 text-sm text-on-surface-variant">결석이나 제외 대상은 학생 화면에서 먼저 비활성 처리합니다.</p>
              </div>
              <div className="rounded-2xl bg-surface-container px-4 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-outline">역할</p>
                <p className="mt-2 text-sm font-semibold text-on-surface">슬롯 수 맞추기</p>
                <p className="mt-2 text-sm text-on-surface-variant">역할별 필요 인원 수가 현실적인지 다시 확인합니다.</p>
              </div>
              <div className="rounded-2xl bg-surface-container px-4 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-outline">실행</p>
                <p className="mt-2 text-sm font-semibold text-on-surface">되돌리기 준비</p>
                <p className="mt-2 text-sm text-on-surface-variant">첫 결과가 마음에 들지 않으면 바로 다시 배정하거나 undo 할 수 있습니다.</p>
              </div>
            </div>
          </Card>

          <AssignmentRunner />
        </div>

        <div className="space-y-6">
          <Card title="현재 배정 대상 학생" description="활성 학생 중 앞쪽 일부를 미리 보여줍니다.">
            {activeStudents.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {activeStudents.map((student) => (
                  <Badge key={student.id} tone="success">
                    {student.name}
                  </Badge>
                ))}
              </div>
            ) : (
              <p className="text-sm text-on-surface-variant">아직 활성 학생이 없습니다.</p>
            )}
          </Card>

          <Card title="현재 역할 구성" description="실행에 사용될 역할의 앞쪽 일부를 미리 보여줍니다.">
            {rolePreview.length > 0 ? (
              <div className="space-y-3">
                {rolePreview.map((role) => (
                  <div
                    key={role.id}
                    className="flex items-center justify-between rounded-2xl bg-surface-container px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-on-surface">{role.name}</p>
                      <p className="text-xs text-on-surface-variant">{role.note ?? '메모 없음'}</p>
                    </div>
                    <Badge tone="warning">{role.requiredCount}명</Badge>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-on-surface-variant">아직 역할이 없습니다.</p>
            )}
          </Card>

          <Card title="실행 순서" description="처음 쓰는 반에서도 바로 따라갈 수 있게 구성했습니다.">
            <ol className="space-y-3 text-sm leading-6 text-on-surface-variant">
              <li>1. 학생과 역할 수가 적절한지 상단 수치를 먼저 확인합니다.</li>
              <li>2. 배정하기를 눌러 첫 결과를 생성합니다.</li>
              <li>3. 결과 화면에서 swap, 이동, undo로 세부 조정을 이어갑니다.</li>
            </ol>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
