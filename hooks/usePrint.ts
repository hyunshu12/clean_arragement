'use client';

export const usePrint = () => {
  const openPrintView = () => {
    window.open('/print', '_blank', 'noopener,noreferrer');
  };

  return { openPrintView };
};
