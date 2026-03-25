import type { AppDocument } from '@/entities/schedule-set/types';
import { saveDocumentToStorage } from '@/persistence/storage';

export const autosaveDocument = (document: AppDocument): void => {
  saveDocumentToStorage(document);
};
