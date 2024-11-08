import React from 'react';
import meta from '../../../meta-data.json';
import { Dialog } from '../../Dialog';
import { StandardClauseItems } from '../StandardClauses/types';
import { StandardClausesContent } from './StandardClausesContext';
import { StandardClausesDialogPropsNext } from './types';

export const StandardClausesDialog: React.FC<StandardClausesDialogPropsNext> = ({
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
    (text: string, clauses?: StandardClauseItems[]) => {
      handleSave(text, clauses);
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
        focusLock={true}
        disableClearTooltip={true}
        displayHeaderIcon={false}
        mountNode={mountNode || (spanRef.current as any)}
        header={
          <h3 className="text-bold m-0 p-m2 pb-s2" style={{ lineHeight: 'var(--epods--line-height-c6)' }}>
            {'Standard clauses'}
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
              return {
                margin: '8px',
                minHeight: 'var(--epods--standard-clauses-min-height)',
                minWidth: 'var(--epods--standard-clauses-min-width)',
                overflow: 'auto',
                padding: '0',
                resize: 'both',
                width: 'var(--epods--standard-clauses-min-width)',
                display: 'flex',
                flexDirection: 'column',
              };
            },
          },
        }}
      >
        <StandardClausesContent handleClose={handleClose} handleSave={onHandleSave} standardCauses={standardCauses} />
      </Dialog>
      <span ref={spanRef}></span>
    </>
  );
};
