import React from 'react';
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
  const [isOpen, setIsOpen] = React.useState(false);

  React.useEffect(() => {
    setIsOpen(openModal);
  }, [openModal]);

  const onHandleSave = React.useCallback(
    (txt: string, clause?: StandardClauseItems) => {
      handleSave(txt, clause);
    },
    [handleSave]
  );

  const spanRef = React.useRef(null);

  return (
    <>
      <Dialog
        aria-label="" // We don't want aria-label on the Dialog
        data-testid="epods-standard-clauses-dialog"
        isDraggable={true}
        isOpen={isOpen}
        onClose={handleClose}
        mountNode={mountNode || (spanRef.current as any)}
        header="Standard Clauses"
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
      <span ref={spanRef}></span>
    </>
  );
};
