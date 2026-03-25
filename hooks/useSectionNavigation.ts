'use client';

import { useEffect, useState } from 'react';

import type { DashboardSectionId } from '@/constants/app';

const isDashboardSectionId = (
  sectionIds: readonly DashboardSectionId[],
  value: string | null,
): value is DashboardSectionId => Boolean(value && sectionIds.includes(value as DashboardSectionId));

export const useSectionNavigation = (
  sectionIds: readonly DashboardSectionId[],
  offset = 96,
) => {
  const [activeSection, setActiveSection] = useState<DashboardSectionId>(sectionIds[0]);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const syncFromHash = () => {
      const hash = window.location.hash.replace('#', '');

      if (isDashboardSectionId(sectionIds, hash)) {
        setActiveSection(hash);
      }
    };

    const updateActiveSection = () => {
      let currentSection: DashboardSectionId | null = null;
      let bestTop = Number.NEGATIVE_INFINITY;

      sectionIds.forEach((sectionId) => {
        const element = document.getElementById(sectionId);

        if (!element) {
          return;
        }

        const top = element.getBoundingClientRect().top - offset;

        if (top <= 24 && top > bestTop) {
          bestTop = top;
          currentSection = sectionId;
        }
      });

      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    syncFromHash();
    updateActiveSection();

    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('scroll', updateActiveSection, { passive: true });

    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('scroll', updateActiveSection);
    };
  }, [offset, sectionIds]);

  const navigateToSection = (sectionId: DashboardSectionId) => {
    setActiveSection(sectionId);

    if (typeof window === 'undefined') {
      return;
    }

    const element = document.getElementById(sectionId);

    if (!element) {
      window.history.replaceState(null, '', `#${sectionId}`);
      return;
    }

    const targetTop = window.scrollY + element.getBoundingClientRect().top - offset;
    window.history.replaceState(null, '', `#${sectionId}`);
    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  };

  return {
    activeSection,
    navigateToSection,
  };
};
