import { APP_STORAGE_KEY } from '@/constants/app';
import type { AppDocument } from '@/entities/schedule-set/types';
import { validateAppDocument } from '@/lib/validation/app-document';

const isBrowser = (): boolean => typeof window !== 'undefined';

export const loadDocumentFromStorage = (): AppDocument | null => {
  if (!isBrowser()) {
    return null;
  }

  const raw = window.localStorage.getItem(APP_STORAGE_KEY);

  if (!raw) {
    return null;
  }

  try {
    const parsed = JSON.parse(raw) as unknown;
    const validation = validateAppDocument(parsed);
    return validation.success ? validation.data : null;
  } catch {
    return null;
  }
};

export const saveDocumentToStorage = (document: AppDocument): void => {
  if (!isBrowser()) {
    return;
  }

  window.localStorage.setItem(APP_STORAGE_KEY, JSON.stringify(document));
};

export const clearDocumentFromStorage = (): void => {
  if (!isBrowser()) {
    return;
  }

  window.localStorage.removeItem(APP_STORAGE_KEY);
};
