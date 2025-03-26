import React, { FC, useCallback, useRef } from 'react';
import meta from '../../../meta-data.json';
import { Dialog } from '../../Dialog';
import { StandardClauseItems } from '../StandardClauses/types';
import { StandardClausesContent } from './StandardClausesContext';
import { dialogStyles } from './styles';
import { StandardClausesDialogPropsNext } from './types';

export const StandardClausesDialog: FC<StandardClausesDialogPropsNext> = ({
  openModal,
  handleClose,
  handleSave,
  standardCauses,
  mountNode,
  minSearchLength
}) => {
  const spanRef = useRef<HTMLSpanElement>(null);

  const onHandleSave = useCallback(
    (text: string, clauses?: StandardClauseItems[]) => {
      handleSave(text, clauses);
    },
    [handleSave]
  );

  return (
    <>
      <Dialog
        aria-label="" // We don't want aria-label on the Dialog
        data-testid="epods-standard-clauses-dialog"
        isDraggable={true}
        isOpen={openModal}
        onClose={handleClose}
        focusLock={true}
        disableClearTooltip={true}
        displayHeaderIcon={false}
        mountNode={mountNode || (spanRef.current as any)}
        header={
          <h3 className="text-bold m-0 p-m2 pb-s2" style={{ lineHeight: 'var(--epods--line-height-c6)' }}>
            Standard clauses
          </h3>
        }
        overrides={{
          DialogContainer: {
            props: {
              'data-epo': `epo-standard-clauses-${meta.version}`,
            },
          },
          Dialog: {
            style: () => {
              return dialogStyles;
            },
          },
        }}
      >
        <StandardClausesContent handleClose={handleClose} handleSave={onHandleSave} standardCauses={standardCauses} minSearchLength={minSearchLength} />
      </Dialog>
      <span ref={spanRef}></span>
    </>
  );
};
