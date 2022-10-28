import React from 'react';

import { styled, StyletronComponent } from 'styletron-react';

import { MIcon } from '../../../../../Components/Icon';
import TaskKeys from '../../../ActionStatusLabels';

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
	// span {
	//   font-size: 12px;
	//   font-weight: 600;
	//   margin-right: 4px;
	// }
});

export default ActionStatus;
