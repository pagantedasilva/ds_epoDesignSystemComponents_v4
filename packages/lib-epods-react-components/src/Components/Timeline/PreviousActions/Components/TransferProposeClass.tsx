import { styled, StyletronComponent } from 'styletron-react';
import React from 'react';

import { Badge } from '../../../../Components/Badge';
import { RoleIndicator } from '../../../../Components/Role-indicator';
import { ArrowForward } from '../../../../Icons/ArrowForward';

const TransferProposeClass = ({ teamManager, newTeamManager, leadClass, newLeadClass } : { teamManager?: any, newTeamManager?: any, leadClass?: any, newLeadClass?: any }) => {
	return (
		<TransferProposeClassWrapper>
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
			<VerticalSeperator className="mr-s ml-s" />
			<div className="d-inline-flex">
				<Badge backgroundColor="var(--epods--color-white)">{leadClass}</Badge>
				<ArrowForward style={{ color: 'var(--epods--color-bluegrey-600)' }} />
				<Badge backgroundColor="var(--epods--color-white)">{newLeadClass}</Badge>
			</div>
		</TransferProposeClassWrapper>
	);
};

const VerticalSeperator: StyletronComponent<any> = styled('div', {
	borderLeft: '1px solid var(--epods--color-bluegrey-500)',
});

const TransferProposeClassWrapper: StyletronComponent<any> = styled('div', {
	display: 'flex',
});

export default TransferProposeClass;
