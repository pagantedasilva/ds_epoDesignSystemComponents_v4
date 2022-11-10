import { styled, StyletronComponent } from 'styletron-react';
import React from 'react';

import { Badge } from '../../../../Components/Badge';
import { RoleIndicator } from '../../../../Components/Role-indicator';
import { ArrowForward } from '../../../../Icons/ArrowForward';

const TransferProposeClass = ({ grid }: { grid?: boolean }) => {
	return (
		<TransferProposeClassWrapper>
			<RoleIndicator
				className="w-auto"
				asBadge
				// onlyAvatar={grid}
				clampLine={1}
				letterBreak
				size="mini"
				name="Maierean Florinel"
				code="LM"
				outlined={false}
				nameTooltipPlacement="right"
				tooltipPlacement="right"
			/>
			<ArrowForward className="m-auto" style={{ color: 'var(--epods--color-bluegrey-600)' }} />
			<RoleIndicator
				className="w-auto"
				asBadge
				// onlyAvatar={grid}
				clampLine={1}
				letterBreak
				size="mini"
				name="Maierean Florinel"
				code="LM"
				nameTooltipPlacement="right"
				tooltipPlacement="right"
			/>
			<VerticalSeperator className="mr-s ml-s" />
			<div className="d-inline-flex">
				<Badge backgroundColor="var(--epods--color-white)">A01G31/02</Badge>
				<ArrowForward style={{ color: 'var(--epods--color-bluegrey-600)' }} />
				<Badge backgroundColor="var(--epods--color-white)">A01G31/04</Badge>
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
