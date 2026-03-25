'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

import { useAssignmentWorkspace } from '../hooks/use-assignment-workspace';

export const AssignmentRunner = () => {
  const { summary, generateAssignments, undoLastChange, loadSampleData, assignment } = useAssignmentWorkspace();

  return (
    <Card title="3. 랜덤 배정 실행" description="배정 전 핵심 수치를 확인하고 새 결과를 즉시 생성합니다.">
      <div className="grid gap-3 md:grid-cols-4">
        <div className="rounded-xl bg-surface-container-low p-4">
          <p className="text-xs uppercase tracking-[0.18em] text-outline">활성 학생</p>
          <p className="mt-2 text-2xl font-semibold text-on-surface">{summary.activeStudentCount}</p>
        </div>
        <div className="rounded-xl bg-surface-container-low p-4">
          <p className="text-xs uppercase tracking-[0.18em] text-outline">필요 슬롯</p>
          <p className="mt-2 text-2xl font-semibold text-on-surface">{summary.totalRequiredSlots}</p>
        </div>
        <div className="rounded-xl bg-surface-container-low p-4">
          <p className="text-xs uppercase tracking-[0.18em] text-outline">미배정 예정/결과</p>
          <p className="mt-2 text-2xl font-semibold text-on-surface">{summary.unassignedCount}</p>
        </div>
        <div className="rounded-xl bg-surface-container-low p-4">
          <p className="text-xs uppercase tracking-[0.18em] text-outline">미충족 슬롯</p>
          <p className="mt-2 text-2xl font-semibold text-on-surface">{summary.emptySlotCount}</p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {summary.activeStudentCount > summary.totalRequiredSlots ? <Badge tone="warning">학생 수가 더 많아 일부 학생은 미배정됩니다.</Badge> : null}
        {summary.activeStudentCount < summary.totalRequiredSlots ? <Badge tone="warning">역할 수요가 더 많아 일부 슬롯은 비어 있게 됩니다.</Badge> : null}
        {assignment ? <Badge tone="success">최근 배정 생성 완료</Badge> : <Badge>아직 배정 전</Badge>}
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <Button onClick={generateAssignments}>배정하기</Button>
        <Button variant="secondary" onClick={undoLastChange}>
          최근 작업 되돌리기
        </Button>
        <Button variant="ghost" onClick={loadSampleData}>
          샘플 데이터 불러오기
        </Button>
      </div>

      <p className="mt-4 text-sm text-on-surface-variant">
        자동 저장은 항상 켜져 있습니다. 학생 활성 여부나 역할 수요를 바꾸면 기존 배정은 안전하게 초기화됩니다.
      </p>
    </Card>
  );
};
