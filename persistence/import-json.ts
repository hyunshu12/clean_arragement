import type { AppDocument } from '@/entities/schedule-set/types';
import { validateAppDocument } from '@/lib/validation/app-document';

export const parseImportedDocument = (text: string):
  | { success: true; data: AppDocument }
  | { success: false; error: string } => {
  try {
    const parsed = JSON.parse(text) as unknown;
    const validation = validateAppDocument(parsed);

    if (!validation.success) {
      return {
        success: false,
        error: validation.errors.join(' '),
      };
    }

    return { success: true, data: validation.data };
  } catch {
    return { success: false, error: 'JSON 파일을 해석할 수 없습니다.' };
  }
};
