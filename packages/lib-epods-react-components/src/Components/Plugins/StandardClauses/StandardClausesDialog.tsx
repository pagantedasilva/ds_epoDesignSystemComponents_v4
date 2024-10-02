import React, { useCallback, useRef } from 'react';
import { Dialog } from '../../Dialog';
import { StandardClausesContent } from './StandardClausesContext';
import { StandardClauseItems, StandardClausesDialogProps } from './types';

export const StandardClausesDialog: React.FC<StandardClausesDialogProps> = ({
  openModal,
  handleClose,
  handleSave,
  standardCauses,
  mountNode,
}) => {
  const spanRef = useRef<HTMLSpanElement>(null);

  const onHandleSave = useCallback(
    (txt: string, clause?: StandardClauseItems) => {
      handleSave(txt, clause);
    },
    [handleSave]
  );

  return (
    <>
      <Dialog
        aria-label="Standard Clauses"
        data-testid="epods-standard-clauses-dialog"
        isOpen={openModal}
        onClose={handleClose}
        mountNode={mountNode || spanRef.current as any}
        hideHeader
        overrides={{
          Dialog: {
            style: () => {
              return { height: '85vh', overflow: 'auto', minHeight: 'fit-content', margin: '8px' };
            },
          },
        }}
      >
        <StandardClausesContent
          handleClose={handleClose}
          handleSave={onHandleSave}
          standardCausesData={standardCauses}
        />
      </Dialog>
      <span ref={spanRef}/>
    </>
  );
};