import React from 'react';
import { StatefulTooltip as BWStatefulTooltip } from 'baseui/tooltip';
import { MIcon } from '../Icon';
import { overrides } from './overrides';
import { IDummyProps } from './types';

export const StatefulTooltip: React.FC<IDummyProps> = (props: IDummyProps) => {
	const { content, ...rest } = props;
	const pos = props.position ? props.position : 'auto';
	const newContent = () => {
		return (
			<div style={{ display: 'flex' }}>
				<span>{props.iconBefore && <MIcon icon={props.iconBefore} color="white" />}</span>
				<span>{props.content}</span>
				<span>{props.iconAfter && <MIcon icon={props.iconAfter} color="white" />}</span>
			</div>
		);
	};

	return (
		<BWStatefulTooltip showArrow placement={pos} content={newContent} {...rest} overrides={overrides(props)}>
			{props.children}
		</BWStatefulTooltip>
	);
};
