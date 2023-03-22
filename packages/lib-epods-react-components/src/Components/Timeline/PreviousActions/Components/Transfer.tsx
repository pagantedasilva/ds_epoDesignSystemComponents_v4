import { styled, StyletronComponent } from 'styletron-react';
import React from 'react';

import { RoleIndicator } from '../../../../Components/Role-indicator';
import { ArrowForward } from '../../../../Icons/ArrowForward';

const Transfer = ({ teamManager, newTeamManager, isCurrentUser } : { teamManager?: any, newTeamManager?: any, isCurrentUser?: boolean }) => {
	const isOutlined = isCurrentUser !== undefined && isCurrentUser !== null && !isCurrentUser;

	return (
		<TransferWrapper>
			<RoleIndicator
				className="w-auto"
				asBadge
				outlined={isOutlined}
				clampLine={1}
				letterBreak
				size="mini"
				name={`${teamManager?.firstName} ${teamManager?.lastName}`}
				code="LM"
				nameTooltipPlacement="right"
				tooltipPlacement="right"
			/>
			<ArrowForward size="24px" className="my-auto mx-0" style={{ color: 'var(--epods--color-bluegrey-600)' }} />
			<RoleIndicator
				className="w-auto"
				style={{ marginLeft: '1px !important' }}
				asBadge
				outlined={isOutlined}
				clampLine={1}
				letterBreak
				size="mini"
				name={`${newTeamManager?.firstName} ${newTeamManager?.lastName}`}
				code="LM"
				nameTooltipPlacement="right"
				tooltipPlacement="right"
			/>
		</TransferWrapper>
	);
};

const TransferWrapper: StyletronComponent<any> = styled('div', {
	display: 'flex',
	alignItems: 'center',
	minWidth: 'max-content',
});

export default Transfer;
