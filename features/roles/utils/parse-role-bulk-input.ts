import { parseMultilineInput } from '@/lib/utils';

export type ParsedRoleBulkItem = {
  name: string;
  requiredCount: number;
  note?: string;
};

export const parseRoleBulkInput = (value: string): ParsedRoleBulkItem[] => {
  const items: ParsedRoleBulkItem[] = [];

  parseMultilineInput(value).forEach((line) => {
    const [name, countText, note] = line.split(',').map((part) => part?.trim());
    const requiredCount = Number.parseInt(countText ?? '1', 10);

    if (!name) {
      return;
    }

    items.push({
      name,
      requiredCount: Number.isFinite(requiredCount) && requiredCount > 0 ? requiredCount : 1,
      note: note || undefined,
    });
  });

  return items;
};
