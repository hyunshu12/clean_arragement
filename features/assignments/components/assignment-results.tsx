'use client';

import { useEffect, useMemo, useState } from 'react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { Icon } from '@/components/ui/icon';
import { formatDateTime } from '@/lib/date/format-date-time';
import { cn } from '@/lib/utils';

import { useAssignmentWorkspace } from '../hooks/use-assignment-workspace';
import { ManualAdjustmentPanel } from './manual-adjustment-panel';

type ActiveSelection =
  | {
      type: 'swap';
      slotId: string;
    }
  | {
      type: 'move';
      studentId: string;
      label: string;
      initial: string;
    };

const getRoleIcon = (roleName: string): string => {
  if (roleName.includes('바닥')) {
    return 'mop';
  }

  if (roleName.includes('칠판') || roleName.includes('교탁')) {
    return 'edit_square';
  }

  if (roleName.includes('복도')) {
    return 'directions_walk';
  }

  if (roleName.includes('창문') || roleName.includes('창틀')) {
    return 'window';
  }

  if (roleName.includes('분리수거') || roleName.includes('재활용')) {
    return 'recycling';
  }

  return 'cleaning_services';
};

const getInitial = (name: string): string => name.trim().charAt(0) || '?';

export const AssignmentResults = () => {
  const {
    assignment,
    rows,
    unassignedStudents,
    summary,
    lastAction,
    moveStudentToUnassigned,
    undoLastChange,
    generateAssignments,
    moveStudentToSlot,
    swapAssignments,
    loadSampleData,
  } = useAssignmentWorkspace();
  const [activeSelection, setActiveSelection] = useState<ActiveSelection | null>(null);

  useEffect(() => {
    setActiveSelection(null);
  }, [assignment?.id]);

  const flattenedSlots = useMemo(
    () =>
      rows.flatMap((row) =>
        row.slots.map(({ slot, student }) => ({
          slotId: slot.id,
          roleName: row.role.name,
          order: slot.order,
          student,
        })),
      ),
    [rows],
  );

  const selectedSwapSlot =
    activeSelection?.type === 'swap'
      ? flattenedSlots.find((entry) => entry.slotId === activeSelection.slotId) ?? null
      : null;
  const assignedStudentCount = Math.max(summary.activeStudentCount - summary.unassignedCount, 0);

  const startMoveSelection = (studentId: string, label: string, initial: string) => {
    setActiveSelection((current) =>
      current?.type === 'move' && current.studentId === studentId
        ? null
        : { type: 'move', studentId, label, initial },
    );
  };

  const handleSwapClick = (slotId: string) => {
    if (activeSelection?.type === 'swap') {
      if (activeSelection.slotId === slotId) {
        setActiveSelection(null);
        return;
      }

      swapAssignments(activeSelection.slotId, slotId);
      setActiveSelection(null);
      return;
    }

    setActiveSelection({ type: 'swap', slotId });
  };

  const handleEmptySlotClick = (slotId: string) => {
    if (activeSelection?.type !== 'move') {
      return;
    }

    moveStudentToSlot(activeSelection.studentId, slotId);
    setActiveSelection(null);
  };

  if (!assignment) {
    return (
      <section className="space-y-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="group relative overflow-hidden rounded-xl bg-surface-container-lowest p-8 md:col-span-2">
            <div className="relative z-10">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                배정 리포트
              </span>
              <h2 className="font-headline text-3xl font-bold tracking-tight text-on-surface">
                학생과 역할을 입력하면 바로 배정할 수 있습니다
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-on-surface-variant">
                청소 역할 수요와 활성 학생 수를 비교해 랜덤 배정을 만들고, 이후에는 역할 카드 안에서 직접 바꾸거나
                빈 슬롯에 이동시킬 수 있습니다.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button onClick={generateAssignments}>첫 배정 실행</Button>
              <Button variant="secondary" onClick={loadSampleData}>
                샘플 데이터 불러오기
              </Button>
            </div>
            <div className="absolute -bottom-12 -right-12 h-48 w-48 rounded-full bg-primary/5 blur-3xl transition-colors group-hover:bg-primary/10" />
          </div>

          <div className="rounded-xl border border-outline-variant/15 bg-surface-container-low p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-headline font-bold text-on-surface">배정 준비 상태</h3>
              <Icon name="info" className="text-outline" />
            </div>
            <div className="grid gap-3 text-sm">
              <div className="rounded-lg bg-white px-4 py-3 shadow-sm">
                <div className="text-outline">활성 학생</div>
                <div className="mt-1 text-lg font-semibold text-on-surface">{summary.activeStudentCount}명</div>
              </div>
              <div className="rounded-lg bg-white px-4 py-3 shadow-sm">
                <div className="text-outline">필요 슬롯</div>
                <div className="mt-1 text-lg font-semibold text-on-surface">{summary.totalRequiredSlots}칸</div>
              </div>
            </div>
            <div className="mt-4">
              <EmptyState
                title="아직 배정 결과가 없습니다."
                description="학생과 역할을 입력한 뒤 배정하기를 누르면 카드형 결과 화면이 여기에 표시됩니다."
              />
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-8">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="group relative overflow-hidden rounded-xl bg-surface-container-lowest p-8 md:col-span-2">
          <div className="relative z-10">
            <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              배정 리포트
            </span>
            <h2 className="font-headline text-3xl font-bold tracking-tight text-on-surface">
              자동 배정이 완료되었습니다
            </h2>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-outline">
              <span className="flex items-center gap-1">
                <Icon name="calendar_today" className="text-[16px]" />
                {formatDateTime(assignment.createdAt)}
              </span>
              <span className="flex items-center gap-1">
                <Icon name="check_circle" className="text-[16px]" />
                {assignedStudentCount} / {summary.activeStudentCount} 명 배정됨
              </span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {summary.shortageRoles.map((row) => (
                <Badge key={row.role.id} tone="danger">
                  {row.role.name} 미충족 {row.shortageCount}명
                </Badge>
              ))}
              {lastAction ? <Badge>{lastAction}</Badge> : null}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="secondary" className="gap-2" onClick={undoLastChange}>
              <Icon name="undo" className="text-[18px]" />
              실행 취소
            </Button>
            <Button onClick={generateAssignments}>다시 배정하기</Button>
          </div>

          <div className="absolute -bottom-12 -right-12 h-48 w-48 rounded-full bg-primary/5 blur-3xl transition-colors group-hover:bg-primary/10" />
        </div>

        <div className="rounded-xl border border-outline-variant/15 bg-surface-container-low p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-headline font-bold text-on-surface">
              미배정 학생 ({unassignedStudents.length})
            </h3>
            <Icon name="warning" className={cn('text-[20px]', unassignedStudents.length > 0 ? 'text-error' : 'text-outline')} />
          </div>
          <div className="flex flex-wrap gap-2">
            {unassignedStudents.length > 0 ? (
              unassignedStudents.map((student) => {
                const isSelected =
                  activeSelection?.type === 'move' && activeSelection.studentId === student.id;

                return (
                  <button
                    key={student.id}
                    type="button"
                    onClick={() =>
                      startMoveSelection(student.id, `${student.name} (미배정)`, getInitial(student.name))
                    }
                    className={cn(
                      'group flex items-center gap-2 rounded-lg border bg-white px-3 py-2 text-sm shadow-sm transition-colors',
                      isSelected
                        ? 'border-primary text-primary'
                        : 'border-outline-variant/20 hover:border-primary',
                    )}
                  >
                    <span className="font-medium">{student.name}</span>
                    <Icon
                      name="add_circle"
                      className={cn(
                        'text-base transition-opacity',
                        isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100',
                      )}
                    />
                  </button>
                );
              })
            ) : (
              <p className="text-sm text-outline">현재 미배정 학생이 없습니다.</p>
            )}
          </div>
          <p className="mt-4 text-xs text-outline">학생을 클릭한 뒤 빈 역할 슬롯을 누르면 바로 배정됩니다.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {rows.map((row) => {
          const fulfilledCount = row.slots.filter((entry) => entry.student !== null).length;
          const roleIcon = getRoleIcon(row.role.name);

          return (
            <article
              key={row.role.id}
              className="rounded-xl bg-surface-container-lowest p-5 shadow-panel transition-all hover:bg-white"
            >
              <div className="mb-6 flex items-start justify-between">
                <div>
                  <h4 className="font-headline text-lg font-bold leading-none text-on-surface">
                    {row.role.name}
                  </h4>
                  <span
                    className={cn(
                      'mt-2 inline-flex rounded-full px-2 py-0.5 text-xs font-medium',
                      row.shortageCount > 0
                        ? 'bg-error-container text-error'
                        : 'bg-secondary-container text-on-secondary-fixed-variant',
                    )}
                  >
                    {row.shortageCount > 0
                      ? `미충족 ${fulfilledCount}/${row.role.requiredCount}`
                      : `충족 ${fulfilledCount}/${row.role.requiredCount}`}
                  </span>
                </div>
                <Icon name={roleIcon} className="text-outline" />
              </div>

              <div className="space-y-3">
                {row.slots.map(({ slot, student }) => {
                  if (!student) {
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => handleEmptySlotClick(slot.id)}
                        className={cn(
                          'flex w-full items-center justify-center rounded-lg border-2 border-dashed bg-surface-container-lowest p-3 text-sm font-medium transition-colors',
                          activeSelection?.type === 'move'
                            ? 'border-primary text-primary hover:bg-primary/5'
                            : 'border-outline-variant text-outline hover:bg-surface-container-low',
                        )}
                      >
                        <div className="flex items-center gap-2">
                          <Icon
                            name={activeSelection?.type === 'move' ? 'person_add' : 'add'}
                            className="text-[18px]"
                          />
                          <span>{activeSelection?.type === 'move' ? '여기에 배정' : '빈 슬롯'}</span>
                        </div>
                      </button>
                    );
                  }

                  const isSwapSource =
                    activeSelection?.type === 'swap' && activeSelection.slotId === slot.id;
                  const isMoveSource =
                    activeSelection?.type === 'move' && activeSelection.studentId === student.id;

                  return (
                    <div
                      key={slot.id}
                      className={cn(
                        'group flex items-center justify-between rounded-lg bg-surface-container-low p-3 transition-colors hover:bg-surface-container-high',
                        isSwapSource && 'ring-2 ring-primary',
                        isMoveSource && 'ring-2 ring-secondary',
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={cn(
                            'flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold',
                            slot.order % 3 === 1 && 'bg-primary-fixed text-on-primary-fixed',
                            slot.order % 3 === 2 && 'bg-secondary-fixed text-on-secondary-fixed',
                            slot.order % 3 === 0 && 'bg-tertiary-fixed text-on-tertiary-fixed',
                          )}
                        >
                          {getInitial(student.name)}
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-on-surface">{student.name}</div>
                          <div className="text-xs text-outline">{slot.order}번 슬롯</div>
                        </div>
                      </div>

                      <div className="flex gap-1 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
                        <button
                          type="button"
                          className="rounded-md p-1.5 transition-colors hover:bg-white"
                          title="맞바꾸기"
                          aria-label="맞바꾸기"
                          onClick={() => handleSwapClick(slot.id)}
                        >
                          <Icon name="swap_horiz" className="text-lg" />
                        </button>
                        <button
                          type="button"
                          className="rounded-md p-1.5 transition-colors hover:bg-white"
                          title="이동 준비"
                          aria-label="이동 준비"
                          onClick={() =>
                            startMoveSelection(
                              student.id,
                              `${student.name} (${row.role.name})`,
                              getInitial(student.name),
                            )
                          }
                        >
                          <Icon name="open_with" className="text-lg" />
                        </button>
                        <button
                          type="button"
                          className="rounded-md p-1.5 transition-colors hover:bg-white"
                          title="미배정으로 이동"
                          aria-label="미배정으로 이동"
                          onClick={() => {
                            moveStudentToUnassigned(slot.id);
                            setActiveSelection(null);
                          }}
                        >
                          <Icon name="person_remove" className="text-lg" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </article>
          );
        })}

        <a
          href="#roles"
          className="group flex min-h-72 flex-col items-center justify-center gap-4 rounded-xl border-2 border-dashed border-outline-variant/30 bg-surface-container-low/50 p-8 transition-all hover:border-primary/50"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-surface-container-high transition-colors group-hover:bg-primary/10">
            <Icon name="add" className="text-outline transition-colors group-hover:text-primary" />
          </div>
          <span className="text-sm font-semibold text-outline transition-colors group-hover:text-primary">
            새로운 역할 추가
          </span>
        </a>
      </div>

      <div className="rounded-xl border border-outline-variant/20 bg-surface-container-lowest px-5 py-4 text-sm text-on-surface-variant">
        최근 변경사항: {lastAction ?? '아직 수동 변경 기록이 없습니다.'}
      </div>

      <ManualAdjustmentPanel />

      {activeSelection ? (
        <div className="fixed bottom-6 left-1/2 z-[60] flex w-[min(92vw,860px)] -translate-x-1/2 items-center gap-4 rounded-full bg-on-surface px-6 py-4 text-white shadow-float">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            {activeSelection.type === 'swap' && selectedSwapSlot?.student ? (
              <>
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
                  {getInitial(selectedSwapSlot.student.name)}
                </div>
                <span className="truncate text-sm font-medium">
                  {selectedSwapSlot.student.name} ({selectedSwapSlot.roleName})
                </span>
                <Icon name="swap_horiz" className="text-primary-fixed-dim" />
                <span className="truncate text-sm text-slate-300">맞바꿀 대상을 선택하세요...</span>
              </>
            ) : activeSelection.type === 'move' ? (
              <>
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
                  {activeSelection.initial}
                </div>
                <span className="truncate text-sm font-medium">{activeSelection.label}</span>
                <Icon name="open_with" className="text-primary-fixed-dim" />
                <span className="truncate text-sm text-slate-300">빈 슬롯을 선택하세요...</span>
              </>
            ) : null}
          </div>
          <button
            type="button"
            className="rounded-full bg-white/10 px-3 py-1 text-xs transition-colors hover:bg-white/20"
            onClick={() => setActiveSelection(null)}
          >
            취소
          </button>
        </div>
      ) : null}
    </section>
  );
};
