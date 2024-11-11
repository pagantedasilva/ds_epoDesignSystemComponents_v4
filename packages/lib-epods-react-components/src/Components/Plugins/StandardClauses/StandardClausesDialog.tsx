import React, { FC, useCallback, useRef } from 'react';
import { Dialog } from '../../Dialog';
import { StandardClausesContent } from './StandardClausesContext';
import { StandardClauseItems, StandardClausesDialogProps } from './types';
import { dialogStyles } from './styles';

export const StandardClausesDialog: FC<StandardClausesDialogProps> = ({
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
        aria-label="" // We don't want aria-label on the Dialog
        data-testid="epods-standard-clauses-dialog"
        isOpen={openModal}
        onClose={handleClose}
        mountNode={mountNode || (spanRef.current as any)}
        hideHeader={true}
        overrides={{
          Dialog: {
            style: () => {
              return dialogStyles;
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
      <span ref={spanRef}></span>
    </>
  );
};
