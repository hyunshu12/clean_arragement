import { parseMultilineInput } from '@/lib/utils';

export const parseStudentBulkInput = (value: string): string[] => parseMultilineInput(value);
