import { styled, StyletronComponent } from 'styletron-react';
import React from 'react';

import { RoleIndicator } from '../../../../Components/Role-indicator';
import { ArrowForward } from '../../../../Icons/ArrowForward';

const Transfer = ({
	proposer,
	newProposer,
	currentUserId,
}: {
	proposer?: any;
	newProposer?: any;
	currentUserId?: string;
}) => {
	return (
		<TransferWrapper>
			<RoleIndicator
				className="w-auto"
				asBadge
				outlined={proposer?.id !== currentUserId}
				clampLine={1}
				letterBreak
				size="mini"
				name={`${proposer?.firstName} ${proposer?.lastName}`}
				code="LM"
				nameTooltipPlacement="right"
				tooltipPlacement="right"
			/>
			<ArrowForward size="24px" className="my-auto mx-0" style={{ color: 'var(--epods--color-bluegrey-600)' }} />
			<RoleIndicator
				className="w-auto"
				style={{ marginLeft: '1px !important' }}
				asBadge
				outlined={newProposer?.id !== currentUserId}
				clampLine={1}
				letterBreak
				size="mini"
				name={`${newProposer?.firstName} ${newProposer?.lastName}`}
				code="LM"
				nameTooltipPlacement="right"
				tooltipPlacement="right"
			/>
		</TransferWrapper>
	);
};

const TransferWrapper: StyletronComponent<any, any> = styled('div', {
	display: 'flex',
	alignItems: 'center',
	minWidth: 'max-content',
});

export default Transfer;
