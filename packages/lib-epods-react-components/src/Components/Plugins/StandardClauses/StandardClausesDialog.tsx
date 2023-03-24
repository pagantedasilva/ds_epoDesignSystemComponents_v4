import React from 'react';
import { Dialog } from '../../Dialog';
import { StandardClausesContent } from './StandardClausesContext';
import { StandardClausesDialogProps } from './types';

export const StandardClausesDialog: React.FC<StandardClausesDialogProps> = ({
	openModal,
	handleClose,
	handleSave,
	standardCauses,
}) => {
	const [isOpen, setIsOpen] = React.useState(false);

	React.useEffect(() => {
		setIsOpen(openModal);
	}, [openModal]);

	const onHandleSave = React.useCallback(
		(txt: string) => {
			handleSave(txt);
		},
		[handleSave],
	);

	const spanRef = React.useRef(null);

	return (
		<>
			<Dialog
				data-testid="dialog"
				closeable={false}
				isOpen={isOpen}
				mountNode={spanRef?.current as any}
				hideHeader={true}
				onClose={() => {
					handleClose();
					setIsOpen(false);
				}}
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
			<span ref={spanRef}></span>
		</>
	);
};
