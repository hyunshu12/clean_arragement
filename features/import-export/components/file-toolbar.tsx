'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { MESSAGES } from '@/constants/messages';
import { useImportFile } from '@/hooks/useImportFile';
import { usePrint } from '@/hooks/usePrint';
import { useAppStore } from '@/store/app-store';

import { downloadCsvDocument, downloadJsonDocument } from '../services/file-download';

export const FileToolbar = () => {
  const { state, actions, dispatch } = useAppStore();
  const { openPrintView } = usePrint();
  const { inputId, inputRef, openFileDialog, handleFileChange } = useImportFile({
    onSuccess: actions.importDocument,
    onError: (message) => {
      dispatch({
        type: 'SET_NOTICE',
        notice: {
          kind: 'error',
          message: `${MESSAGES.importInvalid} ${message}`,
        },
      });
    },
  });

  return (
    <Card
      title="5. 파일 저장 / 불러오기"
      description="JSON으로 현재 상태를 보관하고, CSV와 인쇄 전용 화면으로 결과를 바로 꺼낼 수 있습니다."
    >
      <input id={inputId} ref={inputRef} type="file" accept="application/json,.json" className="hidden" onChange={handleFileChange} />
      <div className="mb-5">
        <h3 className="text-sm font-semibold text-on-surface">문서 저장 / 복원</h3>
        <div className="mt-3 flex flex-wrap gap-3">
          <Button
            onClick={() => {
              downloadJsonDocument(actions.exportDocument());
              dispatch({
                type: 'SET_NOTICE',
                notice: { kind: 'success', message: MESSAGES.exportSuccess },
              });
            }}
          >
            JSON 저장
          </Button>
          <Button variant="secondary" onClick={openFileDialog}>
            JSON 불러오기
          </Button>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-on-surface">6. CSV 추출 / 인쇄</h3>
        <div className="mt-3 flex flex-wrap gap-3">
          <Button
            variant="secondary"
            onClick={() => {
              downloadCsvDocument(state.document);
              dispatch({
                type: 'SET_NOTICE',
                notice: { kind: 'success', message: MESSAGES.csvSuccess },
              });
            }}
            disabled={!state.document.currentAssignment}
          >
            CSV 다운로드
          </Button>
          <Button variant="ghost" onClick={openPrintView} disabled={!state.document.currentAssignment}>
            인쇄용 보기
          </Button>
        </div>
      </div>
    </Card>
  );
};
