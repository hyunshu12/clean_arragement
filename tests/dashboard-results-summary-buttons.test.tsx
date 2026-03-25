import React from 'react';
import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import ResultsPage from '@/app/results/page';

import { renderWithStore } from './test-utils';

describe('dashboard results summary buttons', () => {
  it('handles summary card actions inside the dedicated results page', async () => {
    const user = userEvent.setup();
    vi.spyOn(Math, 'random').mockReturnValue(0.1);

    renderWithStore(<ResultsPage />);

    const emptySummarySection = screen
      .getByText('학생과 역할을 입력하면 바로 배정할 수 있습니다')
      .closest('section');

    expect(emptySummarySection).toBeTruthy();

    await user.click(
      within(emptySummarySection!).getByRole('button', { name: '샘플 데이터 불러오기' }),
    );

    await user.click(within(emptySummarySection!).getByRole('button', { name: '첫 배정 실행' }));

    await waitFor(() => {
      expect(screen.getByText('자동 배정이 완료되었습니다')).toBeInTheDocument();
    });

    const resultSection = screen.getByText('자동 배정이 완료되었습니다').closest('section');
    expect(resultSection).toBeTruthy();

    await user.click(screen.getAllByTitle('이동 준비')[0]);
    expect(screen.getByText('빈 슬롯을 선택하세요...')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '취소' }));
    expect(screen.queryByText('빈 슬롯을 선택하세요...')).not.toBeInTheDocument();

    await user.click(within(resultSection!).getByRole('button', { name: '다시 배정하기' }));
    expect(screen.getByText('자동 배정이 완료되었습니다')).toBeInTheDocument();

    await user.click(within(resultSection!).getByRole('button', { name: '실행 취소' }));
    expect(screen.getAllByText('직전 작업을 되돌렸습니다.').length).toBeGreaterThan(0);
  });
});
