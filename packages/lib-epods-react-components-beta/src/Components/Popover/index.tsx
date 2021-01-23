import { type } from 'os';
import React from 'react';
import { IPopoverProps, IOpenInterface } from './types';
import { IPopoverProps as IPopoverStatefulProps } from './types-stateful';
import { View } from './view';
import { View as StatefulView } from './view-stateful';

//export { IPopoverProps } from './types';

export const Popover = (props: IPopoverProps & IOpenInterface) => {
	const { ...rest } = props;
	return <View {...rest} />;
};

//export { IPopoverProps as IPopoverStatefulProps } from './types-stateful';

export const StatefulPopover = (props: IPopoverStatefulProps & IOpenInterface) => {
	const { ...rest } = props;
	return <StatefulView {...rest} />;
};
