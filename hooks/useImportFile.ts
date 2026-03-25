'use client';

import { useId, useRef, type ChangeEvent } from 'react';

import { parseImportedDocument } from '@/persistence/import-json';

type UseImportFileOptions = {
  onSuccess: (document: import('@/entities/schedule-set/types').AppDocument) => void;
  onError: (message: string) => void;
};

export const useImportFile = ({ onSuccess, onError }: UseImportFileOptions) => {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement | null>(null);

  const openFileDialog = () => {
    inputRef.current?.click();
  };

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    const text = await file.text();
    const result = parseImportedDocument(text);

    if (!result.success) {
      onError(result.error);
      event.target.value = '';
      return;
    }

    onSuccess(result.data);
    event.target.value = '';
  };

  return {
    inputId,
    inputRef,
    openFileDialog,
    handleFileChange,
  };
};
