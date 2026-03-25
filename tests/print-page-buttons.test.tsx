import React from 'react';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import PrintPage from '@/app/print/page';
import { APP_STORAGE_KEY, createSampleDocument } from '@/constants/app';
import { generateAssignmentResult } from '@/features/assignments/services/assignment-engine';

import { renderWithStore } from './test-utils';

describe('print page button', () => {
  it('opens browser print dialog from print view button', async () => {
    const user = userEvent.setup();
    vi.spyOn(Math, 'random').mockReturnValue(0.1);

    const document = createSampleDocument();
    document.currentAssignment = generateAssignmentResult(document.students, document.roles, () => 0.1);
    window.localStorage.setItem(APP_STORAGE_KEY, JSON.stringify(document));

    renderWithStore(<PrintPage />);

    await waitFor(() => {
      expect(screen.getByRole('button', { name: '지금 인쇄' })).toBeInTheDocument();
    });

    await user.click(screen.getByRole('button', { name: '지금 인쇄' }));

    expect(window.print).toHaveBeenCalled();
  });
});
