'use client';

import { AppShell, AppShellLink } from '@/components/layout/app-shell';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { StudentEditor } from '@/features/students/components/student-editor';
import { useAppStore } from '@/store/app-store';

export default function StudentsPage() {
  const { state } = useAppStore();
  const activeCount = state.document.students.filter((student) => student.isActive).length;
  const inactiveStudents = state.document.students.filter((student) => !student.isActive);
  const notedStudents = state.document.students.filter((student) => Boolean(student.note));

  return (
    <AppShell
      currentPage="students"
      eyebrow="Step 1"
      title="학생 명단을 정리하세요"
      description="이 화면에서는 배정 대상 학생을 정리합니다. 이름을 바로 수정할 수 있고, 메모와 활성 여부까지 함께 관리할 수 있습니다."
      heroClassName="bg-gradient-to-br from-primary-fixed/70 via-white to-surface-container-lowest"
      heroGlowClassName="bg-primary/15"
      actions={
        <>
          <AppShellLink href="/roles">다음: 역할 관리</AppShellLink>
          <AppShellLink href="/assign" className="bg-surface-container-high">
            바로 배정 준비 보기
          </AppShellLink>
        </>
      }
      supplementary={
        <Card title="학생 현황" description="배정에 포함되는 학생 수를 여기서 바로 확인할 수 있습니다.">
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
            <div className="rounded-2xl bg-primary-fixed px-4 py-3 text-on-primary-fixed">
              <p className="text-xs font-medium opacity-70">전체 학생</p>
              <p className="mt-2 text-xl font-semibold">{state.document.students.length}명</p>
            </div>
            <div className="rounded-2xl bg-secondary-fixed px-4 py-3 text-on-secondary-fixed">
              <p className="text-xs font-medium opacity-70">활성 학생</p>
              <p className="mt-2 text-xl font-semibold">{activeCount}명</p>
            </div>
          </div>
        </Card>
      }
    >
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-6">
          <Card title="반 입력 워크플로" description="처음부터 입력할 때도, 기존 명단을 가져올 때도 같은 흐름으로 맞췄습니다.">
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-surface-container px-4 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-outline">1</p>
                <p className="mt-2 text-sm font-semibold text-on-surface">이름 추가</p>
                <p className="mt-2 text-sm text-on-surface-variant">직접 입력하거나 줄바꿈 붙여넣기로 한 번에 채웁니다.</p>
              </div>
              <div className="rounded-2xl bg-surface-container px-4 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-outline">2</p>
                <p className="mt-2 text-sm font-semibold text-on-surface">메모 정리</p>
                <p className="mt-2 text-sm text-on-surface-variant">자리, 도구 담당, 유의사항 같은 정보를 남겨 둡니다.</p>
              </div>
              <div className="rounded-2xl bg-surface-container px-4 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-outline">3</p>
                <p className="mt-2 text-sm font-semibold text-on-surface">배정 대상 확정</p>
                <p className="mt-2 text-sm text-on-surface-variant">빠지는 학생은 비활성 처리해 이후 배정에서 자동 제외합니다.</p>
              </div>
            </div>
          </Card>

          <StudentEditor />
        </div>

        <div className="space-y-6">
          <Card title="명단 인사이트" description="현재 입력 상태를 짧게 요약해 보여줍니다.">
            <div className="flex flex-wrap gap-2">
              <Badge>{state.document.students.length}명 등록</Badge>
              <Badge tone="success">{activeCount}명 배정 포함</Badge>
              <Badge tone={inactiveStudents.length > 0 ? 'warning' : 'default'}>
                {inactiveStudents.length}명 비활성
              </Badge>
              <Badge tone={notedStudents.length > 0 ? 'success' : 'default'}>
                메모 {notedStudents.length}건
              </Badge>
            </div>
            <p className="mt-4 text-sm leading-6 text-on-surface-variant">
              비활성 학생은 결과 화면에 나오지 않으니, 결석 예정자나 이번 순번에서 제외할 학생이 있으면 여기서
              먼저 체크를 끄는 편이 깔끔합니다.
            </p>
          </Card>

          <Card title="현재 제외 학생" description="이번 배정에서 빠질 학생을 바로 확인할 수 있습니다.">
            {inactiveStudents.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {inactiveStudents.map((student) => (
                  <Badge key={student.id} tone="warning">
                    {student.name}
                  </Badge>
                ))}
              </div>
            ) : (
              <p className="text-sm text-on-surface-variant">현재 제외된 학생이 없습니다.</p>
            )}
          </Card>

          <Card title="입력 팁" description="반 명단을 빠르게 정리할 때 유용한 기준입니다.">
            <ul className="space-y-3 text-sm leading-6 text-on-surface-variant">
              <li>줄바꿈 붙여넣기로 한 번에 여러 학생을 추가할 수 있습니다.</li>
              <li>결석이나 제외 대상은 체크를 끄면 이번 배정에서 자동 제외됩니다.</li>
              <li>학생별 메모는 자리 위치, 주의사항 같은 보조 정보로 남겨두면 좋습니다.</li>
            </ul>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
