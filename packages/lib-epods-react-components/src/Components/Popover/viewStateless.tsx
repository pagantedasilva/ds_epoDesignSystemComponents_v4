import React from 'react';
import { Popover } from 'baseui/popover';
import { IDummyProps } from './typesStateless';
import { overrides as customOverrides } from './overrides';

export const StatelessPopover = (props: IDummyProps) => {
	const { showArrow = true, anchorProps, overrides, ...rest } = props;
	return (
		<Popover showArrow={showArrow} {...rest} overrides={customOverrides(props)}>
			{anchorProps && (
				<div style={{ display: 'inline-flex' }} {...anchorProps}>
					{props.children}
				</div>
			)}
			{!anchorProps && props.children}
		</Popover>
	);
};
