import React from 'react';
import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import FilesPage from '@/app/files/page';
import StudentsPage from '@/app/students/page';
import { DASHBOARD_SECTIONS } from '@/constants/app';

import { renderWithStore } from './test-utils';

describe('dashboard sidebar', () => {
  it('renders route links and highlights the current page', () => {
    const { unmount } = renderWithStore(<StudentsPage />);

    const desktopNavigation = screen.getAllByRole('navigation')[0];

    for (const section of DASHBOARD_SECTIONS) {
      const link = within(desktopNavigation).getByRole('link', { name: section.label });

      expect(link).toHaveAttribute('href', section.href);
      if (section.id === 'students') {
        expect(link).toHaveAttribute('aria-current', 'page');
      } else {
        expect(link).not.toHaveAttribute('aria-current');
      }
    }

    unmount();

    renderWithStore(<FilesPage />);

    const filesDesktopNavigation = screen.getAllByRole('navigation')[0];
    expect(
      within(filesDesktopNavigation).getByRole('link', { name: '파일 추출' }),
    ).toHaveAttribute('aria-current', 'page');
  });
});
