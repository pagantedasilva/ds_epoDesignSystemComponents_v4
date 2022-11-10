import React from 'react';

import { styled, StyletronComponent } from 'styletron-react';
import { MIcon } from '../../../../../Components/Icon';

const ActionStatus = ({
	action,
	taskKey,
	actionStatusDetails
}: {
	action?: string | null | undefined;
	taskKey?: string | null | undefined;
	actionStatusDetails: any;
}) => {
	// TODO: Review typing
	const info: any =
		action && taskKey && actionStatusDetails && actionStatusDetails[taskKey] && actionStatusDetails[taskKey][action]
			? actionStatusDetails[taskKey][action]
			: null;

	return info && info.label ? (
		<ActionStatusWrapper>
			<span>{info.label}</span>
			<MIcon icon={info.icon} color={info.color} size="medium" />
		</ActionStatusWrapper>
	) : null;
};

const ActionStatusWrapper: StyletronComponent<any> = styled('div', {
	display: 'flex',
	alignItems: 'center',
	span: {
		fontSize: '12px',
		fontWeight: '600',
		marginRight: '4px',
	},
});

export default ActionStatus;
