import React from 'react';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import AssignPage from '@/app/assign/page';
import ResultsPage from '@/app/results/page';

import { StoreWrapper } from './test-utils';

describe('dashboard assignment buttons', () => {
  it('handles assignment actions across assign and results pages', async () => {
    const user = userEvent.setup();
    vi.spyOn(Math, 'random').mockReturnValue(0.1);

    const view = render(
      <StoreWrapper>
        <AssignPage />
      </StoreWrapper>,
    );

    const runnerSection = screen.getByText('3. 랜덤 배정 실행').closest('section');
    expect(runnerSection).toBeTruthy();

    await user.click(within(runnerSection!).getByRole('button', { name: '샘플 데이터 불러오기' }));
    await user.click(within(runnerSection!).getByRole('button', { name: '배정하기' }));

    await waitFor(() => {
      expect(screen.getByText('최근 배정 생성 완료')).toBeInTheDocument();
    });

    await user.click(within(runnerSection!).getByRole('button', { name: '최근 작업 되돌리기' }));
    expect(screen.getAllByText('직전 작업을 되돌렸습니다.').length).toBeGreaterThan(0);

    await user.click(within(runnerSection!).getByRole('button', { name: '배정하기' }));

    await waitFor(() => {
      expect(screen.getByText('최근 배정 생성 완료')).toBeInTheDocument();
    });

    view.rerender(
      <StoreWrapper>
        <ResultsPage />
      </StoreWrapper>,
    );

    await waitFor(() => {
      expect(screen.getByText('자동 배정이 완료되었습니다')).toBeInTheDocument();
    });

    const swapButtons = screen.getAllByTitle('맞바꾸기');
    await user.click(swapButtons[0]);
    expect(screen.getByText('맞바꿀 대상을 선택하세요...')).toBeInTheDocument();
    await user.click(swapButtons[1]);
    await waitFor(() => {
      expect(screen.queryByText('맞바꿀 대상을 선택하세요...')).not.toBeInTheDocument();
    });

    const moveOutButtons = screen.getAllByTitle('미배정으로 이동');
    await user.click(moveOutButtons[0]);
    await waitFor(() => {
      expect(screen.getByText(/미배정 학생 \(2\)/)).toBeInTheDocument();
    });

    const unassignedStudentButton = screen.getAllByRole('button', {
      name: /김하준|박서윤|이도윤|최지우|정민서|윤지후/,
    })[0];
    await user.click(unassignedStudentButton);
    await user.click(screen.getByRole('button', { name: '여기에 배정' }));

    await waitFor(() => {
      expect(screen.getByText(/미배정 학생 \(1\)/)).toBeInTheDocument();
    });

    const manualSection = screen.getByText('정밀 조정 도구').closest('section');
    expect(manualSection).toBeTruthy();

    await user.click(screen.getAllByTitle('미배정으로 이동')[0]);
    await waitFor(() => {
      expect(screen.getByText(/미배정 학생 \(2\)/)).toBeInTheDocument();
    });

    const comboBoxes = within(manualSection!).getAllByRole('combobox');
    const moveStudentOptions = comboBoxes[2].querySelectorAll('option');
    await user.selectOptions(comboBoxes[2], moveStudentOptions[moveStudentOptions.length - 1].value);
    await user.selectOptions(comboBoxes[3], comboBoxes[3].querySelectorAll('option')[1].value);
    await user.click(within(manualSection!).getByRole('button', { name: '빈 슬롯으로 이동' }));

    await waitFor(() => {
      expect(screen.getByText(/미배정 학생 \(1\)/)).toBeInTheDocument();
    });

    await user.selectOptions(comboBoxes[0], comboBoxes[0].querySelectorAll('option')[1].value);
    await user.selectOptions(comboBoxes[1], comboBoxes[1].querySelectorAll('option')[2].value);
    await user.click(within(manualSection!).getByRole('button', { name: '서로 바꾸기' }));

    expect(screen.getAllByText('학생 배정을 교체했습니다.').length).toBeGreaterThan(0);
  });
});
