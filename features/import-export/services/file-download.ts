import { convertAssignmentToCsv } from '@/lib/csv/assignment-to-csv';
import { downloadTextFile } from '@/lib/utils';
import { serializeDocument } from '@/persistence/export-json';
import type { AppDocument } from '@/entities/schedule-set/types';

import { createCsvFileName, createJsonFileName } from '../utils/file-names';

export const downloadJsonDocument = (document: AppDocument): void => {
  downloadTextFile(serializeDocument(document), createJsonFileName(), 'application/json;charset=utf-8');
};

export const downloadCsvDocument = (document: AppDocument): void => {
  downloadTextFile(
    convertAssignmentToCsv(document.roles, document.students, document.currentAssignment),
    createCsvFileName(),
    'text/csv;charset=utf-8',
  );
};
