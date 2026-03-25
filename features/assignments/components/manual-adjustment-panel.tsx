'use client';

import { useState } from 'react';

import { FieldLabel } from '@/components/forms/field-label';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useAppStore } from '@/store/app-store';

import { useAssignmentWorkspace } from '../hooks/use-assignment-workspace';
import {
  getEmptySlotOptions,
  getMovableStudentOptions,
  getOccupiedSlotOptions,
} from '../utils/get-manual-action-options';

export const ManualAdjustmentPanel = () => {
  const { state } = useAppStore();
  const { assignment, swapAssignments, moveStudentToSlot } = useAssignmentWorkspace();
  const occupiedSlots = getOccupiedSlotOptions(state.document);
  const emptySlots = getEmptySlotOptions(state.document);
  const movableStudents = getMovableStudentOptions(state.document);
  const [sourceSlotId, setSourceSlotId] = useState('');
  const [targetSlotId, setTargetSlotId] = useState('');
  const [moveStudentId, setMoveStudentId] = useState('');
  const [moveTargetSlotId, setMoveTargetSlotId] = useState('');

  if (!assignment) {
    return null;
  }

  return (
    <Card
      title="정밀 조정 도구"
      description="카드 안에서 바로 조정할 수 있지만, 필요한 경우 아래 선택 도구로도 같은 작업을 수행할 수 있습니다."
    >
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="space-y-3 rounded-xl border border-outline-variant/20 bg-surface-container-low p-4">
          <FieldLabel>학생 A가 있는 슬롯</FieldLabel>
          <select
            name="swap-source-slot"
            className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-3 py-2.5 text-sm text-on-surface"
            value={sourceSlotId}
            onChange={(event) => setSourceSlotId(event.target.value)}
          >
            <option value="">선택하세요</option>
            {occupiedSlots.map((slot) => (
              <option key={slot.slotId} value={slot.slotId}>
                {slot.label}
              </option>
            ))}
          </select>

          <FieldLabel>학생 B가 있는 슬롯</FieldLabel>
          <select
            name="swap-target-slot"
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            value={targetSlotId}
            onChange={(event) => setTargetSlotId(event.target.value)}
          >
            <option value="">선택하세요</option>
            {occupiedSlots.map((slot) => (
              <option key={slot.slotId} value={slot.slotId}>
                {slot.label}
              </option>
            ))}
          </select>

          <Button
            className="w-full"
            onClick={() => {
              if (!sourceSlotId || !targetSlotId || sourceSlotId === targetSlotId) {
                return;
              }

              swapAssignments(sourceSlotId, targetSlotId);
              setSourceSlotId('');
              setTargetSlotId('');
            }}
          >
            서로 바꾸기
          </Button>
        </div>

        <div className="space-y-3 rounded-xl border border-outline-variant/20 bg-surface-container-low p-4">
          <FieldLabel>이동할 학생</FieldLabel>
          <select
            name="move-student"
            className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-3 py-2.5 text-sm text-on-surface"
            value={moveStudentId}
            onChange={(event) => setMoveStudentId(event.target.value)}
          >
            <option value="">선택하세요</option>
            {movableStudents.map((student) => (
              <option key={student.studentId} value={student.studentId}>
                {student.label}
              </option>
            ))}
          </select>

          <FieldLabel hint="빈 슬롯만 선택 가능합니다.">이동할 빈 슬롯</FieldLabel>
          <select
            name="move-target-slot"
            className="w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-3 py-2.5 text-sm text-on-surface"
            value={moveTargetSlotId}
            onChange={(event) => setMoveTargetSlotId(event.target.value)}
          >
            <option value="">선택하세요</option>
            {emptySlots.map((slot) => (
              <option key={slot.slotId} value={slot.slotId}>
                {slot.label}
              </option>
            ))}
          </select>

          <Button
            variant="secondary"
            className="w-full"
            onClick={() => {
              if (!moveStudentId || !moveTargetSlotId) {
                return;
              }

              moveStudentToSlot(moveStudentId, moveTargetSlotId);
              setMoveStudentId('');
              setMoveTargetSlotId('');
            }}
            disabled={emptySlots.length === 0}
          >
            빈 슬롯으로 이동
          </Button>
        </div>
      </div>
    </Card>
  );
};
