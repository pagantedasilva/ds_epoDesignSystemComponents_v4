import React from 'react';
import { Popover } from 'baseui/popover';
import { IDummyProps } from './typesStateless';
import { overrides } from './overrides';

export const StatelessPopover = (props: IDummyProps) => {
	const { showArrow = true, ...rest } = props;
	return (
		<Popover showArrow={showArrow} {...rest} overrides={overrides(props)}>
			<span>{props.children}</span>
		</Popover>
	);
};
