import React, { useCallback } from 'react';
import { Dialog } from '../../Dialog';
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
		<Dialog
			data-testid="dialog"
			closeable={false}
			isOpen={true}
			hideHeader={true}
			onClose={() => handleClose}
			overrides={{
				Dialog: {
					style: () => {
						return { height: '95vh', overflow: 'auto', minHeight: 'fit-content' };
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
	);
};
