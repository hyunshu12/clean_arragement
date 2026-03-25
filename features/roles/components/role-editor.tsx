'use client';

import { useState } from 'react';

import { FieldLabel } from '@/components/forms/field-label';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { EmptyState } from '@/components/ui/empty-state';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

import { useRoles } from '../hooks/use-roles';
import { parseRoleBulkInput } from '../utils/parse-role-bulk-input';

export const RoleEditor = () => {
  const { roles, addRole, addRolesBulk, updateRole, removeRole } = useRoles();
  const [bulkValue, setBulkValue] = useState('');

  const handleBulkAdd = () => {
    const parsedRoles = parseRoleBulkInput(bulkValue);

    if (parsedRoles.length === 0) {
      return;
    }

    addRolesBulk(parsedRoles);
    setBulkValue('');
  };

  return (
    <Card
      title="2. 청소 역할 편집"
      description="각 역할의 필요 인원 수를 설정할 수 있습니다. 예: 칠판 1명, 바닥 2명."
      action={<Button variant="secondary" onClick={addRole}>역할 추가</Button>}
    >
      {roles.length === 0 ? (
        <EmptyState title="역할이 아직 없습니다." description="역할을 추가한 뒤 랜덤 배정을 실행할 수 있습니다." />
      ) : (
        <div className="space-y-3">
          {roles.map((role) => (
            <div
              key={role.id}
              className="grid gap-3 rounded-xl border border-outline-variant/20 bg-surface-container-low p-3 md:grid-cols-[1.2fr_0.4fr_1fr_auto]"
            >
              <Input
                aria-label={`${role.name} 역할명`}
                name={`role-name-${role.id}`}
                autoComplete="off"
                value={role.name}
                onChange={(event) => updateRole(role.id, { name: event.target.value })}
                placeholder="역할명…"
              />
              <Input
                aria-label={`${role.name} 필요 인원`}
                name={`role-required-count-${role.id}`}
                type="number"
                min={1}
                value={role.requiredCount}
                onChange={(event) =>
                  updateRole(role.id, {
                    requiredCount: Math.max(Number.parseInt(event.target.value || '1', 10), 1),
                  })
                }
              />
              <Input
                aria-label={`${role.name} 메모`}
                name={`role-note-${role.id}`}
                autoComplete="off"
                value={role.note ?? ''}
                onChange={(event) => updateRole(role.id, { note: event.target.value || undefined })}
                placeholder="메모 (선택)…"
              />
              <Button variant="ghost" onClick={() => removeRole(role.id)}>
                삭제
              </Button>
            </div>
          ))}
        </div>
      )}

      <div className="mt-6 space-y-3 rounded-xl border border-dashed border-outline-variant bg-surface-container-low p-4">
        <FieldLabel hint="한 줄에 역할명, 필요 인원, 메모 순으로 쉼표로 구분할 수 있습니다.">일괄 입력</FieldLabel>
        <Textarea
          name="role-bulk-input"
          autoComplete="off"
          spellCheck={false}
          value={bulkValue}
          onChange={(event) => setBulkValue(event.target.value)}
          placeholder={'칠판,1\n바닥,2\n분리수거,1,문 앞 바구니 포함'}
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
