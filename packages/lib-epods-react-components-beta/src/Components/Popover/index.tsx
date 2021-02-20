import React from 'react';
import { ISmartProps } from './types';
import { IPopoverProps } from './types-stateful';
import { View } from './view';
import { View as StatefulView } from './view-stateful';

export type PopoverProps = ISmartProps;

export const Popover = (props: ISmartProps ) => {
	const { ...rest } = props;
	return <View {...rest} />;
};

export type StatefulPopoverProps = IPopoverProps;

export const StatefulPopover = (props: StatefulPopoverProps ) => {
	const { ...rest } = props;
	return <StatefulView {...rest} />;
};
