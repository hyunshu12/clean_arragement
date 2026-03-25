'use client';

import { AppShell, AppShellLink } from '@/components/layout/app-shell';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { FileToolbar } from '@/features/import-export/components/file-toolbar';
import { formatDateTime } from '@/lib/date/format-date-time';
import { useAppStore } from '@/store/app-store';
import { selectAssignmentRows, selectUnassignedStudents } from '@/store/selectors';

export default function FilesPage() {
  const { state } = useAppStore();
  const rows = selectAssignmentRows(state.document).slice(0, 4);
  const unassignedStudents = selectUnassignedStudents(state.document);

  return (
    <AppShell
      currentPage="files"
      eyebrow="Step 5"
      title="파일로 저장하고 다시 불러오세요"
      description="현재 상태를 JSON으로 저장하고, CSV 다운로드와 인쇄용 보기로 결과를 바로 꺼낼 수 있습니다. 자동 저장과 수동 파일 저장을 함께 쓰면 수업 환경이 바뀌어도 안정적입니다."
      heroClassName="bg-gradient-to-br from-surface-container via-white to-primary-fixed/40"
      heroGlowClassName="bg-slate-300/30"
      actions={
        <>
          <AppShellLink href="/results">결과 화면으로 돌아가기</AppShellLink>
          <AppShellLink href="/students" className="bg-surface-container-high">
            처음부터 다시 입력하기
          </AppShellLink>
        </>
      }
      supplementary={
        <Card title="현재 문서 상태" description="저장 전에 마지막 상태를 한 번 더 확인할 수 있습니다.">
          <div className="space-y-3 text-sm text-on-surface-variant">
            <div className="rounded-2xl bg-surface-container px-4 py-3">
              마지막 저장 시각: {formatDateTime(state.document.savedAt)}
            </div>
            <div className="rounded-2xl bg-surface-container px-4 py-3">
              학생 {state.document.students.length}명 / 역할 {state.document.roles.length}개
            </div>
            <div className="rounded-2xl bg-surface-container px-4 py-3">
              현재 배정: {state.document.currentAssignment ? '포함됨' : '없음'}
            </div>
          </div>
        </Card>
      }
    >
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-6">
          <Card title="저장/추출 흐름" description="백업과 공유를 분리해서 생각하면 더 안전합니다.">
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-surface-container px-4 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-outline">백업</p>
                <p className="mt-2 text-sm font-semibold text-on-surface">JSON 저장</p>
                <p className="mt-2 text-sm text-on-surface-variant">현재 상태를 그대로 복원할 수 있게 보관합니다.</p>
              </div>
              <div className="rounded-2xl bg-surface-container px-4 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-outline">공유</p>
                <p className="mt-2 text-sm font-semibold text-on-surface">CSV / 인쇄</p>
                <p className="mt-2 text-sm text-on-surface-variant">학급 게시나 출력용으로 빠르게 꺼낼 때 적합합니다.</p>
              </div>
              <div className="rounded-2xl bg-surface-container px-4 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-outline">복원</p>
                <p className="mt-2 text-sm font-semibold text-on-surface">JSON 불러오기</p>
                <p className="mt-2 text-sm text-on-surface-variant">다른 PC나 브라우저에서도 작업을 이어갈 수 있습니다.</p>
              </div>
            </div>
          </Card>

          <FileToolbar />
        </div>

        <div className="space-y-6">
          <Card title="현재 결과 미리보기" description="내보내기 전에 어떤 내용이 포함되는지 간단히 살펴볼 수 있습니다.">
            {rows.length > 0 ? (
              <div className="space-y-3">
                {rows.map((row) => (
                  <div
                    key={row.role.id}
                    className="rounded-2xl bg-surface-container px-4 py-3 text-sm text-on-surface"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-semibold">{row.role.name}</p>
                      <Badge tone={row.shortageCount > 0 ? 'danger' : 'success'}>
                        {row.shortageCount > 0 ? `${row.shortageCount}칸 부족` : '충족'}
                      </Badge>
                    </div>
                    <p className="mt-2 text-on-surface-variant">
                      {row.slots.map(({ student }) => student?.name ?? '미충족 슬롯').join(', ')}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-on-surface-variant">아직 미리볼 배정 결과가 없습니다.</p>
            )}
          </Card>

          <Card title="저장 시 함께 확인할 것" description="파일 내보내기 전에 마지막으로 보면 좋은 항목들입니다.">
            <div className="flex flex-wrap gap-2">
              <Badge>{state.document.students.length}명 학생</Badge>
              <Badge>{state.document.roles.length}개 역할</Badge>
              <Badge tone={state.document.currentAssignment ? 'success' : 'default'}>
                {state.document.currentAssignment ? '배정 포함' : '배정 없음'}
              </Badge>
              <Badge tone={unassignedStudents.length > 0 ? 'warning' : 'default'}>
                미배정 {unassignedStudents.length}명
              </Badge>
            </div>
            <ol className="mt-4 space-y-3 text-sm leading-6 text-on-surface-variant">
              <li>1. 자동 저장이 켜져 있어도 중요한 시점에는 JSON 저장으로 별도 백업을 남깁니다.</li>
              <li>2. 학급 공유용은 CSV 또는 인쇄용 보기로 바로 꺼냅니다.</li>
              <li>3. 다른 기기에서 이어서 작업할 때는 JSON 불러오기를 사용합니다.</li>
            </ol>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
