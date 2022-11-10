import React from 'react';
import { styled, StyletronComponent } from 'styletron-react';

import ChangeLeadClass from './Components/ChangeLeadClass';
import ConfirmClass from './Components/ConfirmClass';
import DivisionAllocation from './Components/DivisionAllocation';
import RemoveClassConfirmation from './Components/RemoveClassConfirmation';
import StatusItem from './Components/StatusItem';
import Transfer from './Components/Transfer';
import TransferProposeClass from './Components/TransferProposeClass';

export enum ACTIONS {
    ALLOCATE,
    CONFIRM_LEAD_CLASS,
    REVERT_LEAD_CLASS,
    REASSIGN_LEAD_CLASS,
	TRANSFER_MANAGER,
	TRANSFER_LEAD_CLASS
};

const PreviousAction = ({
	action,
	taskKey,
	grid,
	dissenting,
	actionStatusDetails
}: {
	action?: string | null | undefined;
	taskKey?: string | null | undefined;
	dissenting?: boolean | null;
	grid?: boolean;
	actionStatusDetails: any;
}) => {

	const actionStatus = action && (action in ACTIONS) ? action : 'DEFAULT';

	return action ? (
		<PreviousActionWrapper>
			{
				({
					ALLOCATE: <DivisionAllocation grid={grid} />,
					CONFIRM_LEAD_CLASS: <ConfirmClass />,
					REVERT_LEAD_CLASS: <RemoveClassConfirmation />,
					REASSIGN_LEAD_CLASS: <TransferProposeClass grid={grid} />,
					TRANSFER_MANAGER: <Transfer />,
					TRANSFER_LEAD_CLASS: <ChangeLeadClass />,
					DEFAULT: <StatusItem dissenting={dissenting} action={action} taskKey={taskKey} actionStatusDetails={actionStatusDetails} />,
				} as any)[actionStatus] // TODO: Review typing
			}
		</PreviousActionWrapper>
	) : null;
};

export const PreviousActionWrapper: StyletronComponent<any> = styled('div', {
	display: 'flex',
});

export default PreviousAction;
