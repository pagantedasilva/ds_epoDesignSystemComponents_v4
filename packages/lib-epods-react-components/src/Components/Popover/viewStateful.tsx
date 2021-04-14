import React from 'react';
import { useStyletron } from 'baseui';
import { StatefulPopover as BWStatefulPopover } from 'baseui/popover';
import { MIcon } from '../Icon';
import { IDummyProps } from './typesStateful';
import { overrides } from './overrides';

export const StatefulPopover = (props: IDummyProps) => {
	const { showArrow = true, ...rest } = props;

	return (
		<BWStatefulPopover showArrow={showArrow} {...rest} overrides={overrides(props)}>
			<span>{props.children}</span>
		</BWStatefulPopover>
	);
};
