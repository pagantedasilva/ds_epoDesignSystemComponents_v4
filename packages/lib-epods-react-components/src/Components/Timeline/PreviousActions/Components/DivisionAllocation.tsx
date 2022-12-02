import { styled, StyletronComponent } from 'styletron-react';
import React from 'react';

import { RoleIndicator } from '../../../../Components/Role-indicator';

const DivisionAllocation = ({ firstExaminer, secondExaminer, chairperson } : { firstExaminer?: any, secondExaminer?: any, chairperson?: any }) => {
	return (
		<DivisionAllocationWrapper>
			<RoleIndicator
				className="mr-s w-auto"
				asBadge
				letterBreak
				clampLine={1}
				clampHeight={40}
				size="mini"
				name={`${firstExaminer.firstName} ${firstExaminer.lastName}`}
				code="1E"
				nameTooltipPlacement="right"
				tooltipPlacement="right"
			/>
			<RoleIndicator
				className="mr-s w-auto"
				asBadge
				letterBreak
				clampLine={1}
				clampHeight={40}
				size="mini"
				name={`${firstExaminer.firstName} ${firstExaminer.lastName}`}
				code="2E"
				nameTooltipPlacement="right"
				tooltipPlacement="right"
			/>
			<RoleIndicator
				className="w-auto"
				asBadge
				letterBreak
				clampLine={1}
				clampHeight={40}
				size="mini"
				name={`${chairperson.firstName} ${chairperson.lastName}`}
				code="CH"
				nameTooltipPlacement="right"
				tooltipPlacement="right"
			/>
		</DivisionAllocationWrapper>
	);
};

const DivisionAllocationWrapper: StyletronComponent<any> = styled('div', {
	display: 'flex',
	width: '100%',
});

export default DivisionAllocation;
