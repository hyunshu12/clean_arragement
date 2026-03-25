import React from 'react';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import AssignPage from '@/app/assign/page';
import FilesPage from '@/app/files/page';
import RolesPage from '@/app/roles/page';
import StudentsPage from '@/app/students/page';

import { StoreWrapper } from './test-utils';

describe('dashboard editor and toolbar buttons', () => {
  it('handles page-specific editors and file actions across routed screens', async () => {
    const user = userEvent.setup();
    vi.spyOn(Math, 'random').mockReturnValue(0.1);

    const view = render(
      <StoreWrapper>
        <StudentsPage />
      </StoreWrapper>,
    );

    const topbar = screen.getByRole('banner');
    const studentSection = screen.getByText('1. 학생 목록 편집').closest('section');
    expect(studentSection).toBeTruthy();

    await user.click(within(studentSection!).getByRole('button', { name: '학생 추가' }));
    expect(within(studentSection!).getByDisplayValue('새 학생')).toBeInTheDocument();

    const studentBulkTextarea = studentSection!.querySelector('textarea') as HTMLTextAreaElement | null;
    expect(studentBulkTextarea).toBeTruthy();
    await user.clear(studentBulkTextarea!);
    await user.type(studentBulkTextarea!, '김민준\n이서연');
    await user.click(within(studentSection!).getByRole('button', { name: '일괄 추가' }));
    expect(within(studentSection!).getByDisplayValue('김민준')).toBeInTheDocument();
    expect(within(studentSection!).getByDisplayValue('이서연')).toBeInTheDocument();
    await user.click(within(studentSection!).getAllByRole('button', { name: '삭제' })[0]);
    expect(within(studentSection!).queryByDisplayValue('새 학생')).not.toBeInTheDocument();

    await user.click(within(topbar).getByRole('button', { name: 'JSON 저장' }));
    expect(URL.createObjectURL).toHaveBeenCalled();
    expect(screen.getByText('현재 상태를 파일로 저장했습니다.')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '닫기' }));

    view.rerender(
      <StoreWrapper>
        <RolesPage />
      </StoreWrapper>,
    );

    const roleSection = screen.getByText('2. 청소 역할 편집').closest('section');
    expect(roleSection).toBeTruthy();

    await user.click(within(roleSection!).getByRole('button', { name: '역할 추가' }));
    expect(within(roleSection!).getByDisplayValue('새 역할')).toBeInTheDocument();

    const roleBulkTextarea = roleSection!.querySelector('textarea') as HTMLTextAreaElement | null;
    expect(roleBulkTextarea).toBeTruthy();
    await user.clear(roleBulkTextarea!);
    await user.type(roleBulkTextarea!, '복도,2');
    await user.click(within(roleSection!).getByRole('button', { name: '일괄 추가' }));
    expect(within(roleSection!).getByDisplayValue('복도')).toBeInTheDocument();
    await user.click(within(roleSection!).getAllByRole('button', { name: '삭제' })[0]);
    expect(within(roleSection!).queryByDisplayValue('새 역할')).not.toBeInTheDocument();

    view.rerender(
      <StoreWrapper>
        <AssignPage />
      </StoreWrapper>,
    );

    const runnerSection = screen.getByText('3. 랜덤 배정 실행').closest('section');
    expect(runnerSection).toBeTruthy();

    await user.click(within(runnerSection!).getByRole('button', { name: '샘플 데이터 불러오기' }));
    expect(screen.getByText('샘플 데이터를 불러왔습니다.')).toBeInTheDocument();
    await user.click(within(runnerSection!).getByRole('button', { name: '배정하기' }));

    await waitFor(() => {
      expect(screen.getByText('최근 배정 생성 완료')).toBeInTheDocument();
    });

    view.rerender(
      <StoreWrapper>
        <FilesPage />
      </StoreWrapper>,
    );

    const filesTopbar = screen.getByRole('banner');
    const fileSection = screen.getByText('5. 파일 저장 / 불러오기').closest('section');
    expect(fileSection).toBeTruthy();

    await user.click(within(filesTopbar).getByRole('button', { name: 'CSV 다운로드' }));
    await user.click(within(filesTopbar).getByRole('button', { name: '인쇄용 보기' }));
    expect(window.open).toHaveBeenCalledWith('/print', '_blank', 'noopener,noreferrer');

    await user.click(within(fileSection!).getByRole('button', { name: 'JSON 저장' }));
    await user.click(within(fileSection!).getByRole('button', { name: 'JSON 불러오기' }));
    await user.click(within(fileSection!).getByRole('button', { name: 'CSV 다운로드' }));
    await user.click(within(fileSection!).getByRole('button', { name: '인쇄용 보기' }));

    expect(HTMLInputElement.prototype.click).toHaveBeenCalled();
    expect(URL.createObjectURL).toHaveBeenCalled();
  });
});
