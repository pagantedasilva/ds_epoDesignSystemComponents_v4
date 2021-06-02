import React from 'react';
import { mergeOverrides, useStyletron } from 'baseui';
import { StatefulPopover as BWStatefulPopover } from 'baseui/popover';
import { MIcon } from '../Icon';
import { IDummyProps } from './typesStateful';
import { overrides as customOverrides } from './overrides';

export const StatefulPopover = (props: IDummyProps, ref: any) => {
	const { showArrow = true, anchorProps, overrides, ...rest } = props;

	return (
		<BWStatefulPopover
			//ref={ref}
			showArrow={showArrow}
			{...rest}
			overrides={overrides ? mergeOverrides(customOverrides(props), overrides) : customOverrides(props)}
		>
			{anchorProps && (
				<div style={{ display: 'inline-flex' }} {...anchorProps}>
					{props.children}
				</div>
			)}
			{!anchorProps && props.children}
		</BWStatefulPopover>
	);
};
