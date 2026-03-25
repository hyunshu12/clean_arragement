'use client';

import { useEffect } from 'react';

import { APP_AUTOSAVE_DELAY } from '@/constants/app';
import type { AppDocument } from '@/entities/schedule-set/types';
import { autosaveDocument } from '@/persistence/autosave';

export const useAutosave = (document: AppDocument, hydrated: boolean) => {
  useEffect(() => {
    if (!hydrated) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      autosaveDocument(document);
    }, APP_AUTOSAVE_DELAY);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [document, hydrated]);
};
