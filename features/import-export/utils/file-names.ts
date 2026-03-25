const formatDateForFileName = (date = new Date()): string =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}_${String(
    date.getHours(),
  ).padStart(2, '0')}-${String(date.getMinutes()).padStart(2, '0')}`;

export const createJsonFileName = (): string => `clean-duty-${formatDateForFileName()}.json`;

export const createCsvFileName = (): string => `clean-duty-${formatDateForFileName()}.csv`;
