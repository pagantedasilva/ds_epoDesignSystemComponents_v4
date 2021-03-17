import React from 'react';
import { useStyletron } from 'baseui';
import { StatefulPopover as BWStatefulPopover } from 'baseui/popover';
import { MIcon } from '../Icon';
import { IDummyProps } from './typesStateful';
import { overrides } from './overrides';
import { popoverContainer, popoverDSComponent } from './styles';

export const StatefulPopover = (props: IDummyProps) => {
	const { content, ...rest } = props;
	const [css, theme] = useStyletron();
	const position = props.position ? props.position : 'auto';
	const newContent = (theme: any) => {
		return (
			<div style={popoverContainer}>
				<div>
					<span>{props.iconBefore && <MIcon icon={props.iconBefore} color="white" />}</span>
					<span>{props.content}</span>
					<span>{props.iconAfter && <MIcon icon={props.iconAfter} color="white" />}</span>
				</div>
				<div style={{ ...popoverDSComponent(theme) }}>{props.DSComponent}</div>
			</div>
		);
	};

	return (
		<BWStatefulPopover
			showArrow
			placement={position}
			content={newContent(theme)}
			{...rest}
			overrides={overrides(props)}
		>
			<span>{props.children}</span>
		</BWStatefulPopover>
	);
};
