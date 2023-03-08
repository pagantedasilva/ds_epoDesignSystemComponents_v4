import React, { useCallback } from 'react';
import { DialogFooter, Dialog } from '../../Dialog';
import { StandardClausesContent } from './StandardClausesContext';
import { StandardClausesDialogProps } from './types';

export const StandardClausesDialog: React.FC<StandardClausesDialogProps> = ({
	handleClose,
	handleSave,
	standardCauses,
}) => {
	const onHandleSave = useCallback(
		(txt: string) => {
			handleSave(txt);
		},
		[handleSave],
	);

	return (
		<Dialog data-testid="dialog" header={null} closeable={false} isOpen={true} onClose={() => handleClose}>
			<StandardClausesContent
				handleClose={handleClose}
				handleSave={onHandleSave}
				standardCausesData={standardCauses}
			/>
		</Dialog>
	);
};
