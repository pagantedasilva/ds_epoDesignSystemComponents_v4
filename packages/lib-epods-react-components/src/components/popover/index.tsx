import React from 'react';
import { IPopoverProps, IOpenInterface } from './types';
import View from './view';
import { withPermissions } from '../../hoc/withPermissions';

type EpoType = IPopoverProps;

export const EpoPopover = (props: EpoType & IOpenInterface) => {
	const { ...rest } = props;

	return <View {...rest} />;
};

export const Popover = withPermissions(EpoPopover);
