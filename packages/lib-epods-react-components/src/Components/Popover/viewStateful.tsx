import React from 'react';
import { useStyletron } from 'baseui';
import { StatefulPopover as BWStatefulPopover } from 'baseui/popover';
import { MIcon } from '../Icon';
import { IDummyProps } from './typesStateful';
import { overrides } from './overrides';

export const StatefulPopover = (props: IDummyProps) => {
	const { showArrow = true, anchorProps, ...rest } = props;

	return (
		<BWStatefulPopover showArrow={showArrow} {...rest} overrides={overrides(props)}>
			<span style={{ display: 'inline-flex' }} {...anchorProps}>
				{props.children}
			</span>
		</BWStatefulPopover>
	);
};
