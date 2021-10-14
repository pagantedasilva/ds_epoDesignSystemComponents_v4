import React from 'react';
import { withOverrides } from '../../../Utilities/hoc/withOverrides';
import { BaseComponentStyling } from './BaseComponentStyling';

import {
	StatefulPopover as BWStatefulPopover,
	StatefulPopoverProps as BaseUIStatefulPopoverProps,
	Popover as BWPopover,
	PopoverProps as BaseUIPopoverProps,
} from 'baseui/popover';

const BaseComponentStatelessPopover = React.forwardRef((props: BaseUIPopoverProps, ref: any) => {
	return (
		<BWPopover ref={ref} {...props}>
			{props.children}
		</BWPopover>
	);
});

export const Popover = withOverrides<BaseUIPopoverProps>(BaseComponentStatelessPopover, BaseComponentStyling as any);

export type PopoverProps = BaseUIPopoverProps;

const BaseComponentStatefulPopover = (props: BaseUIStatefulPopoverProps) => {
	return <BWStatefulPopover {...props} />;
};

export const StatefulPopover = withOverrides<BaseUIStatefulPopoverProps>(
	BaseComponentStatefulPopover,
	BaseComponentStyling as any,
);

export type StatefulPopoverProps = BaseUIStatefulPopoverProps;
