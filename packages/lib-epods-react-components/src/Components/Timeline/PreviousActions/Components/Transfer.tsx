import { styled, StyletronComponent } from 'styletron-react';
import React from 'react';

import { RoleIndicator } from '../../../../Components/Role-indicator';
import { ArrowForward } from '../../../../Icons/ArrowForward';

const Transfer = ({ teamManager, newTeamManager } : { teamManager?: any, newTeamManager?: any }) => {
	return (
		<TransferWrapper>
			<RoleIndicator
				className="w-auto"
				asBadge
				clampLine={1}
				letterBreak
				size="mini"
				name={`${teamManager.firstName} ${teamManager.lastName}`}
				code="LM"
				outlined={false}
				nameTooltipPlacement="right"
				tooltipPlacement="right"
			/>
			<ArrowForward className="m-auto" style={{ color: 'var(--epods--color-bluegrey-600)' }} />
			<RoleIndicator
				className="w-auto"
				asBadge
				clampLine={1}
				letterBreak
				size="mini"
				name={`${newTeamManager.firstName} ${newTeamManager.lastName}`}
				code="LM"
				nameTooltipPlacement="right"
				tooltipPlacement="right"
			/>
		</TransferWrapper>
	);
};

const TransferWrapper: StyletronComponent<any> = styled('div', {
	display: 'flex',
});

export default Transfer;
