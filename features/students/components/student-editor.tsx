'use client';

import { useState } from 'react';

import { FieldLabel } from '@/components/forms/field-label';
import { Card } from '@/components/ui/card';
import { EmptyState } from '@/components/ui/empty-state';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

import { useStudents } from '../hooks/use-students';
import { parseStudentBulkInput } from '../utils/parse-student-bulk-input';

export const StudentEditor = () => {
  const { students, addStudent, addStudentsBulk, updateStudent, removeStudent } = useStudents();
  const [bulkValue, setBulkValue] = useState('');

  const handleBulkAdd = () => {
    const parsedStudents = parseStudentBulkInput(bulkValue);

    if (parsedStudents.length === 0) {
      return;
    }

    addStudentsBulk(parsedStudents);
    setBulkValue('');
  };

  return (
    <Card
      title="1. 학생 목록 편집"
      description="개별 입력과 줄바꿈 기준 일괄 입력을 모두 지원합니다. 비활성 학생은 배정 대상에서 제외됩니다."
      action={<Button variant="secondary" onClick={addStudent}>학생 추가</Button>}
    >
      {students.length === 0 ? (
        <EmptyState title="학생이 아직 없습니다." description="직접 추가하거나 아래 일괄 입력 영역에 이름을 붙여넣어 시작하세요." />
      ) : (
        <div className="space-y-3">
          {students.map((student) => (
            <div
              key={student.id}
              className="grid gap-3 rounded-xl border border-outline-variant/20 bg-surface-container-low p-3 md:grid-cols-[1.2fr_1.2fr_auto_auto]"
            >
              <Input
                aria-label={`${student.name} 이름`}
                name={`student-name-${student.id}`}
                autoComplete="off"
                value={student.name}
                onChange={(event) => updateStudent(student.id, { name: event.target.value })}
                placeholder="학생 이름…"
              />
              <Input
                aria-label={`${student.name} 메모`}
                name={`student-note-${student.id}`}
                autoComplete="off"
                value={student.note ?? ''}
                onChange={(event) => updateStudent(student.id, { note: event.target.value || undefined })}
                placeholder="메모 (선택)…"
              />
              <label className="flex items-center gap-2 rounded-lg border border-outline-variant bg-surface-container-lowest px-3 py-2 text-sm text-on-surface-variant">
                <input
                  type="checkbox"
                  checked={student.isActive}
                  onChange={(event) => updateStudent(student.id, { isActive: event.target.checked })}
                />
                배정 포함
              </label>
              <Button variant="ghost" onClick={() => removeStudent(student.id)}>
                삭제
              </Button>
            </div>
          ))}
        </div>
      )}

      <div className="mt-6 space-y-3 rounded-xl border border-dashed border-outline-variant bg-surface-container-low p-4">
        <FieldLabel hint="줄바꿈 기준으로 학생 이름을 붙여넣으세요.">일괄 입력</FieldLabel>
        <Textarea
          name="student-bulk-input"
          autoComplete="off"
          spellCheck={false}
          value={bulkValue}
          onChange={(event) => setBulkValue(event.target.value)}
          placeholder={'김하준\n박서윤\n이도윤'}
        />
        <div className="flex justify-end">
          <Button variant="secondary" onClick={handleBulkAdd}>
            일괄 추가
          </Button>
        </div>
      </div>
    </Card>
  );
};
