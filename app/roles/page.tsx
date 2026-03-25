'use client';

import { AppShell, AppShellLink } from '@/components/layout/app-shell';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { RoleEditor } from '@/features/roles/components/role-editor';
import { useAppStore } from '@/store/app-store';

export default function RolesPage() {
  const { state } = useAppStore();
  const totalSlots = state.document.roles.reduce((total, role) => total + role.requiredCount, 0);
  const activeStudents = state.document.students.filter((student) => student.isActive).length;
  const demandGap = activeStudents - totalSlots;
  const topRoles = state.document.roles
    .slice()
    .sort((left, right) => right.requiredCount - left.requiredCount)
    .slice(0, 3);

  return (
    <AppShell
      currentPage="roles"
      eyebrow="Step 2"
      title="청소 역할과 필요 인원을 설정하세요"
      description="역할별 필요 인원 수를 조정하면 배정 엔진이 슬롯을 자동 생성합니다. 역할명과 메모를 분리해 두면 출력물도 더 읽기 쉬워집니다."
      heroClassName="bg-gradient-to-br from-tertiary-fixed/80 via-white to-surface-container-lowest"
      heroGlowClassName="bg-tertiary/20"
      actions={
        <>
          <AppShellLink href="/students">학생 화면으로 돌아가기</AppShellLink>
          <AppShellLink href="/assign" className="bg-surface-container-high">
            다음: 배정 실행
          </AppShellLink>
        </>
      }
      supplementary={
        <Card title="역할 현황" description="필요 슬롯 수가 학생 수와 얼마나 맞는지 빠르게 볼 수 있습니다.">
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
            <div className="rounded-2xl bg-tertiary-fixed px-4 py-3 text-on-tertiary-fixed">
              <p className="text-xs font-medium opacity-70">등록 역할</p>
              <p className="mt-2 text-xl font-semibold">{state.document.roles.length}개</p>
            </div>
            <div className="rounded-2xl bg-surface-container px-4 py-3 text-on-surface">
              <p className="text-xs font-medium opacity-70">필요 슬롯</p>
              <p className="mt-2 text-xl font-semibold">{totalSlots}칸</p>
            </div>
          </div>
        </Card>
      }
    >
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-6">
          <Card title="역할 설계 포인트" description="학생 수에 맞는 역할 볼륨을 빠르게 맞추는 데 초점을 둔 화면입니다.">
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-surface-container px-4 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-outline">균형</p>
                <p className="mt-2 text-sm font-semibold text-on-surface">슬롯 수 맞추기</p>
                <p className="mt-2 text-sm text-on-surface-variant">활성 학생 수와 총 슬롯 수 차이를 먼저 확인합니다.</p>
              </div>
              <div className="rounded-2xl bg-surface-container px-4 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-outline">표현</p>
                <p className="mt-2 text-sm font-semibold text-on-surface">메모 남기기</p>
                <p className="mt-2 text-sm text-on-surface-variant">도구 위치나 세부 업무를 메모로 남겨 출력물 가독성을 높입니다.</p>
              </div>
              <div className="rounded-2xl bg-surface-container px-4 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-outline">운영</p>
                <p className="mt-2 text-sm font-semibold text-on-surface">부족 허용</p>
                <p className="mt-2 text-sm text-on-surface-variant">학생 수가 모자라도 앱이 빈 슬롯을 남겨 부족 지점을 알려줍니다.</p>
              </div>
            </div>
          </Card>

          <RoleEditor />
        </div>

        <div className="space-y-6">
          <Card title="수요 밸런스" description="학생 수와 역할 수요가 얼마나 맞는지 바로 볼 수 있습니다.">
            <div className="flex flex-wrap gap-2">
              <Badge>{state.document.roles.length}개 역할</Badge>
              <Badge tone="success">{activeStudents}명 활성 학생</Badge>
              <Badge tone={demandGap >= 0 ? 'default' : 'danger'}>
                {demandGap >= 0 ? `${demandGap}명 여유` : `${Math.abs(demandGap)}칸 부족`}
              </Badge>
            </div>
            <p className="mt-4 text-sm leading-6 text-on-surface-variant">
              여유 인원이 많으면 미배정 학생이 생기고, 슬롯이 더 많으면 결과 화면에서 미충족 슬롯으로 표시됩니다.
            </p>
          </Card>

          <Card title="인원 수요 상위 역할" description="현재 가장 많은 인원을 요구하는 역할부터 확인합니다.">
            {topRoles.length > 0 ? (
              <div className="space-y-3">
                {topRoles.map((role) => (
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

          <Card title="역할 설계 팁" description="현실적인 배정을 위해 아래 기준을 같이 보면 좋습니다.">
            <ul className="space-y-3 text-sm leading-6 text-on-surface-variant">
              <li>한 역할을 2명 이상으로 두면 짝 활동처럼 부담을 줄일 수 있습니다.</li>
              <li>메모에는 위치나 도구 정보를 적어두면 출력표에서 바로 전달됩니다.</li>
              <li>학생 수보다 슬롯이 많아도 앱이 빈 슬롯을 유지해 미충족 상태를 보여줍니다.</li>
            </ul>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
