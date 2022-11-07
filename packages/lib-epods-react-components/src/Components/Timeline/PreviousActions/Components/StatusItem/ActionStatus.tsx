import React from 'react';

import { styled, StyletronComponent } from 'styletron-react';

import TaskKeys from '../../../Components/ActionStatusLabels';
import { MIcon } from '../../../../../Components/Icon';

const ActionStatus = ({
	action,
	taskKey,
}: {
	action?: string | null | undefined;
	taskKey?: string | null | undefined;
}) => {
	// TODO: Review typing
	const info: any =
		action && taskKey && (TaskKeys as any)[taskKey] && (TaskKeys as any)[taskKey][action]
			? (TaskKeys as any)[taskKey][action]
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
